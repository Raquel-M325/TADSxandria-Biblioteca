
from rest_framework.exceptions import ValidationError
from api.models import Participacao


class ParticipacaoService:

    @staticmethod
    def _validar_usuario_unico(etapa_projeto, usuario, excluir_id=None):
        qs = Participacao.objects.filter(
            etapa_projeto=etapa_projeto,
            usuario=usuario,
        )
        if excluir_id is not None:
            qs = qs.exclude(id=excluir_id)
        if qs.exists():
            raise ValidationError(
                {"detail": "Este usuário já faz parte dessa etapa do projeto."}
            )

    @staticmethod
    def listar(filtros):
        participacoes = Participacao.objects.all()

        projeto_pk = filtros.get("projeto_pk")
        if projeto_pk and str(projeto_pk).isdigit():
            participacoes = participacoes.filter(
                etapa_projeto__projeto_id=int(projeto_pk)
            )

        etapa_projeto = filtros.get("etapa_projeto")
        if etapa_projeto and str(etapa_projeto).isdigit():
            participacoes = participacoes.filter(
                etapa_projeto_id=int(etapa_projeto)
            )

        usuario = filtros.get("usuario")
        if usuario and str(usuario).isdigit():
            participacoes = participacoes.filter(usuario_id=int(usuario))

        return participacoes

    @staticmethod
    def criar(dados, etapa_projeto):
        ParticipacaoService._validar_usuario_unico(
            etapa_projeto, dados["usuario"]
        )
        return Participacao.objects.create(
            etapa_projeto=etapa_projeto, **dados
        )

    @staticmethod
    def atualizar(participacao, dados):
        novo_usuario = dados.get("usuario", participacao.usuario)
        ParticipacaoService._validar_usuario_unico(
            participacao.etapa_projeto,
            novo_usuario,
            excluir_id=participacao.id,
        )
        for campo, valor in dados.items():
            setattr(participacao, campo, valor)

        participacao.save()
        return participacao

    @staticmethod
    def deletar(participacao):
        participacao.delete()
