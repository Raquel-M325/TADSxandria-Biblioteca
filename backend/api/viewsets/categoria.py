from rest_framework import viewsets
from api.serializers import CategoriaSerializer
from api.services import CategoriaService


class CategoriaViewSet(viewsets.ModelViewSet):
    serializer_class = CategoriaSerializer

    def get_queryset(self):
        return CategoriaService.listar()

    def perform_create(self, serializer):
        categoria = CategoriaService.criar(
            serializer.validated_data
        )
        serializer.instance = categoria
