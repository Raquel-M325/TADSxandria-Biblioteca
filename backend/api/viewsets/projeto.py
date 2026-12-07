from rest_framework import viewsets
from drf_spectacular.utils import extend_schema, OpenApiParameter

from api.serializers import ProjetoSerializer
from api.facades.projeto_facade import ProjetoFacade


@extend_schema(tags=["Projeto"])
class ProjetoViewSet(viewsets.ModelViewSet):

    serializer_class = ProjetoSerializer

    @extend_schema(
        parameters=[
            OpenApiParameter(
                name="termos",
                description="Busca por termos no título, descrição ou resumo.",
                required=False,
                type=str,
            ),
            OpenApiParameter(
                name="categorias",
                description="Filtra por IDs das categorias. Pode informar vários valores.",
                required=False,
                type={"type": "array", "items": {"type": "integer"}},
                many=True,
                style="form",
                explode=True,
            ),
            OpenApiParameter(
                name="sort",
                description="Ordenação dos projetos.",
                required=False,
                type=str,
                enum=["recentes", "antigos", "avaliacao"],
            ),
        ],
    )
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    def get_queryset(self):
        filtros = {
            "termos": self.request.query_params.get("termos", ""),
            "categorias": self.request.query_params.getlist("categorias"),
            "sort": self.request.query_params.get("sort", "recentes"),
            "usuario_id": self.kwargs.get("usuario_pk"),
        }

        return ProjetoFacade.pesquisar_projetos(filtros)

    def perform_create(self, serializer):
        dados = serializer.validated_data
        usuario_id = self.kwargs.get("usuario_pk") or dados["usuario"].id
        dados_projeto = {
            "titulo": dados.get("titulo"),
            "descricao": dados.get("descricao"),
            "resumo": dados.get("resumo"),
            "logotipo": dados.get("logotipo"),
            "usuario_id": usuario_id,
            "categoria_principal_id": dados["categoria_principal"].id,
            "categorias_secundarias_ids": [
                categoria.id
                for categoria in dados.get("categorias_secundarias", [])
            ],
        }

        serializer.instance = ProjetoFacade.cadastrar_projeto(dados_projeto)
