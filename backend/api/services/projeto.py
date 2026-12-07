from django.contrib.postgres.search import SearchQuery, SearchVector
from django.db.models import Q
from django.utils import timezone
from rest_framework.exceptions import ValidationError as DrfValidationError
from api.models import Projeto
from api.strategies import OrdenadorProjetos

class ProjetoService:

    @staticmethod
    def criar(dados_projeto):
        titulo = dados_projeto.get("titulo", "")

        # Validações de regras de negócio
        if len(titulo) <= 1:
            raise DrfValidationError({"titulo": "Um projeto deve ter mais de uma letra."})

        if Projeto.objects.filter(titulo=titulo).exists():
            raise DrfValidationError({"titulo": "Já existe um projeto cadastrado com este título."})

        projeto = Projeto.objects.create(
            titulo=titulo,
            descricao=dados_projeto.get("descricao", ""),
            resumo=dados_projeto.get("resumo", ""),
            logotipo=dados_projeto.get("logotipo"),
            data_criacao=dados_projeto.get("data_criacao", timezone.now()),
            categoria_principal_id=dados_projeto.get("categoria_principal_id"),
            usuario_id=dados_projeto.get("usuario_id")
        )

        # Adiciona categorias secundárias, se existirem
        if "categorias_secundarias_ids" in dados_projeto:
            projeto.categorias_secundarias.set(dados_projeto["categorias_secundarias_ids"])

        return projeto

    @staticmethod
    def pesquisar(filtros):
        projetos = Projeto.objects.all()

        # Filtro por usuário (criador, participante ou orientador)
        usuario_id = filtros.get("usuario_id")
        if usuario_id:
            projetos = projetos.filter(
                Q(usuario_id=usuario_id)
                | Q(etapas__participacoes__usuario_id=usuario_id)
                | Q(etapas__orientador_id=usuario_id)
            )

        # Filtro por termos (Full-Text Search em português usando o índice GIN)
        termos = filtros.get("termos", "").strip()
        if termos:
            vetor = SearchVector("titulo", "descricao", "resumo", config="portuguese")
            consulta = SearchQuery(termos, config="portuguese")
            projetos = projetos.annotate(busca=vetor).filter(busca=consulta)

        # Filtro por categorias
        categorias = filtros.get("categorias", [])
        if categorias:
            projetos = projetos.filter(
                Q(categoria_principal_id__in=categorias)
                | Q(categorias_secundarias__id__in=categorias)
            )

        projetos = projetos.distinct()

        # Ordenação via padrão Strategy
        ordenador = OrdenadorProjetos.por_criterio(filtros.get("sort", "recentes"))
        return ordenador.executar(projetos)
