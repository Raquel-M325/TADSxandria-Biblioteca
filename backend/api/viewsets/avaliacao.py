from rest_framework import viewsets
from api.serializers import AvaliacaoSerializer
from api.services import AvaliacaoService
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema
from api.models import Projeto


@extend_schema(tags=["Avaliações"])
class AvaliacaoViewSet(viewsets.ModelViewSet):
    serializer_class = AvaliacaoSerializer

    def get_queryset(self):
        projeto_id = self.kwargs.get("projeto_pk")
        return AvaliacaoService.listar(projeto_id)

    def perform_create(self, serializer):

        projeto = get_object_or_404(Projeto, pk=self.kwargs.get("projeto_pk")) 
        avaliacao = AvaliacaoService.criar(
            serializer.validated_data,
            projeto
        )
        serializer.instance = avaliacao

    def perform_update(self, serializer):
        Avaliacao = AvaliacaoService.atualizar(
            serializer.instance, serializer.validated_data
        )
        serializer.instance = Avaliacao

    def perform_destroy(self, instance):
        AvaliacaoService.deletar(instance)