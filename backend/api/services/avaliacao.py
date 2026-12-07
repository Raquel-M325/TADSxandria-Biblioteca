from django.db import IntegrityError
from rest_framework.exceptions import ValidationError

from api.models import Avaliacao
from api.signals import avaliacao_alterada


class AvaliacaoService:

    @staticmethod
    def _notificar_alteracao(projeto, avaliacao, evento):
        avaliacao_alterada.send(
            sender=AvaliacaoService,
            projeto=projeto,
            avaliacao=avaliacao,
            evento=evento,
        )

    @staticmethod
    def listar(projeto_pk):
        return Avaliacao.objects.filter(
            projeto_id=projeto_pk
        ).order_by("nota")

    @staticmethod
    def criar(dados, projeto):
        if Avaliacao.objects.filter(
            usuario=dados["usuario"],
            projeto=projeto
        ).exists():
            raise ValidationError("Você já avaliou este projeto.")

        try:
            avaliacao = Avaliacao.objects.create(
                projeto=projeto,
                **dados
            )
        except IntegrityError:
            raise ValidationError("Você já avaliou este projeto.")

        AvaliacaoService._notificar_alteracao(projeto, avaliacao, "criacao")

        return avaliacao

    @staticmethod
    def atualizar(avaliacao, dados):
        for chave, elemento in dados.items():
            setattr(avaliacao, chave, elemento)

        avaliacao.save()

        AvaliacaoService._notificar_alteracao(
            avaliacao.projeto, avaliacao, "atualizacao"
        )

        return avaliacao

    @staticmethod
    def deletar(avaliacao):
        projeto = avaliacao.projeto

        avaliacao.delete()

        AvaliacaoService._notificar_alteracao(projeto, avaliacao, "remocao")
