from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import viewsets
from api.models import LogAtividade
from api.serializers import LogAtividadeSerializer
from api.services import LogAtividadeService


@extend_schema(tags=["Logs"])
class LogAtividadeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = LogAtividade.objects.all()
    serializer_class = LogAtividadeSerializer

    @extend_schema(
        parameters=[
            OpenApiParameter(
                name="acao",
                description="Filtra por tipo de ação.",
                required=False,
                type=str,
                enum=["criacao", "atualizacao", "remocao"],
            ),
            OpenApiParameter(
                name="entidade",
                description="Filtra pelo nome da entidade (ex: Projeto, Usuario, EtapaProjeto).",
                required=False,
                type=str,
            ),
            OpenApiParameter(
                name="termos",
                description="Busca textual por entidade, usuário ou detalhes.",
                required=False,
                type=str,
            ),
            OpenApiParameter(
                name="limit",
                description="Limita a quantidade máxima de registros retornados.",
                required=False,
                type=int,
            ),
        ],
    )
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    def get_queryset(self):
        filtros = {
            "acao": self.request.query_params.get("acao", ""),
            "entidade": self.request.query_params.get("entidade", ""),
            "termos": self.request.query_params.get("termos", ""),
            "limit": self.request.query_params.get("limit"),
        }
        return LogAtividadeService.listar(filtros)
