from api.models import Projeto

from api.services.projeto import ProjetoService
from api.services.etapaprojeto import EtapaProjetoService
from api.services.avaliacao import AvaliacaoService


class ProjetoFacade:

    @staticmethod
    def consultar_projeto_completo(projeto_id):

        projeto = Projeto.objects.get(id=projeto_id)

        etapas_projeto = EtapaProjetoService.listar().filter(
            projeto_id=projeto_id
        )

        avaliacoes = AvaliacaoService.listar(projeto_id)

        return {
            "projeto": projeto,
            "etapas_projeto": etapas_projeto,
            "avaliacoes": avaliacoes,
        }

    @staticmethod
    def cadastrar_projeto(dados_projeto):
        return ProjetoService.criar(dados_projeto)

    @staticmethod
    def pesquisar_projetos(filtros):
        return ProjetoService.pesquisar(filtros)