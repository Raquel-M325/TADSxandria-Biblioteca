from rest_framework import viewsets
from rest_framework.parsers import MultiPartParser, FormParser
from api.models import Midia, EtapaProjeto
from api.serializers import MidiaSerializer
from api.services import MidiaService
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema


@extend_schema(tags=["Mídias"])
class MidiaViewSet(viewsets.ModelViewSet):
    serializer_class = MidiaSerializer
    parser_classes = [MultiPartParser]

    def get_queryset(self):
        projeto_pk = self.kwargs.get("projeto_pk")
        etapa_pk = self.kwargs.get("etapa_pk")
        return MidiaService.listar(projeto_pk, etapa_pk)

    def perform_create(self, serializer):
        projeto_pk = self.kwargs.get("projeto_pk")
        etapa_pk = self.kwargs.get("etapa_pk")
        etapa = get_object_or_404(EtapaProjeto, pk=etapa_pk, projeto_id=projeto_pk)
        midia = MidiaService.criar(serializer.validated_data, etapa)
        serializer.instance = midia

    def perform_update(self, serializer):
        midia = MidiaService.atualizar(serializer.instance, serializer.validated_data)
        serializer.instance = midia

    def perform_destroy(self, instance):
        MidiaService.deletar(instance)