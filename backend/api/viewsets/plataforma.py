from rest_framework import viewsets
from api.serializers import PlataformaSerializer
from api.services import PlataformaService

class PlataformaViewSet(viewsets.ModelViewSet):

    serializer_class = PlataformaSerializer

    def get_queryset(self):
        return PlataformaService.listar()

    def perform_create(self, serializer):
        plataforma = PlataformaService.criar(
            serializer.validated_data
        )
        serializer.instance = plataforma


    def perform_update(self, serializer):
        plataforma = PlataformaService.atualizar(
            serializer.instance, serializer.validated_data
        )
        serializer.instance = plataforma

    def perform_destroy(self, instance):
        PlataformaService.deletar(instance)
        