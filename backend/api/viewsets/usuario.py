from drf_spectacular.utils import extend_schema
from rest_framework import viewsets
from api.serializers import UsuarioSerializer
from api.services import UsuarioService


@extend_schema(
    tags=["Usuário"],
)
class UsuarioViewSet(viewsets.ModelViewSet):
    serializer_class = UsuarioSerializer

    def get_queryset(self):
        return UsuarioService.listar()
    def perform_create(self, serializer):
        usuario = UsuarioService.criar(
            serializer.validated_data
        )
        serializer.instance = usuario


    def perform_update(self, serializer):
        usuario = UsuarioService.atualizar(
            serializer.instance, serializer.validated_data
        )
        serializer.instance = usuario

    def perform_destroy(self, instance):
        UsuarioService.excluir(instance)
