from drf_spectacular.utils import extend_schema, OpenApiParameter, OpenApiTypes
from .projeto import ProjetoViewSet


@extend_schema(
    tags=["Projetos do Usuário"],
    parameters=[
        OpenApiParameter(
            name="usuario_pk",
            type=OpenApiTypes.INT,
            location=OpenApiParameter.PATH,
            description="ID do usuário.",
        ),
    ],
)
class UsuarioProjetoViewSet(ProjetoViewSet):
    http_method_names = ["get", "head", "options"]
