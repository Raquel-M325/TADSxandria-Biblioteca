from django.db import transaction

from api.services.etapaprojeto import EtapaProjetoService
from api.services.midia import MidiaService
from api.services.participacao import ParticipacaoService


class EtapaProjetoFacade:

    @staticmethod
    def listar_etapas_por_projeto(projeto_id):
        return EtapaProjetoService.listar().filter(
            projeto_id=projeto_id
        )

    @staticmethod
    def consultar_etapa_projeto_completo(projeto_id, etapa_projeto_id):

        # Busca a etapa vinculada ao projeto informado
        etapa_projeto = EtapaProjetoService.listar().get(
            id=etapa_projeto_id,
            projeto_id=projeto_id
        )

        # Dados relacionados diretamente à etapa
        projeto = etapa_projeto.projeto
        orientador = etapa_projeto.orientador

        tecnologias = etapa_projeto.tecnologias.all()
        plataformas = etapa_projeto.plataformas.all()

        # Consulta por meio dos Services existentes
        midias = MidiaService.listar(
            projeto_id,
            etapa_projeto_id
        )

        participacoes = ParticipacaoService.listar({
            "projeto_pk": projeto_id,
            "etapa_projeto": etapa_projeto_id
        })

        # Outros relacionamentos da etapa
        documentos = etapa_projeto.documentos.all()

        return {
            "projeto": projeto,
            "etapa_projeto": etapa_projeto,
            "orientador": orientador,
            "tecnologias": tecnologias,
            "plataformas": plataformas,
            "midias": midias,
            "documentos": documentos,
            "participacoes": participacoes,
        }

    @staticmethod
    @transaction.atomic
    def cadastrar_etapa_projeto(dados):
        return EtapaProjetoService.criar(dados)

    @staticmethod
    @transaction.atomic
    def atualizar_etapa_projeto(
        projeto_id,
        etapa_projeto_id,
        dados
    ):
        etapa_projeto = EtapaProjetoService.listar().get(
            id=etapa_projeto_id,
            projeto_id=projeto_id
        )

        # Separa os relacionamentos ManyToMany dos campos simples
        dados_simples = {
            chave: valor
            for chave, valor in dados.items()
            if chave not in ["tecnologias", "plataformas"]
        }

        etapa_projeto = EtapaProjetoService.atualizar(
            etapa_projeto,
            dados_simples
        )

        # Atualiza os relacionamentos ManyToMany, se enviados
        if "tecnologias" in dados:
            etapa_projeto.tecnologias.set(dados["tecnologias"])

        if "plataformas" in dados:
            etapa_projeto.plataformas.set(dados["plataformas"])

        return etapa_projeto

    @staticmethod
    @transaction.atomic
    def excluir_etapa_projeto(projeto_id, etapa_projeto_id):

        etapa_projeto = EtapaProjetoService.listar().get(
            id=etapa_projeto_id,
            projeto_id=projeto_id
        )

        EtapaProjetoService.deletar(etapa_projeto)