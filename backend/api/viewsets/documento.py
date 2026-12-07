from rest_framework import viewsets, status
from rest_framework.response import Response
from api.serializers import DocumentoSerializer
from api.services import DocumentoService
from api.models import Midia, EtapaProjeto
from rest_framework.parsers import MultiPartParser, FormParser
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

@extend_schema(tags=["Documentos"])
class DocumentoViewSet(viewsets.ModelViewSet):
    serializer_class = DocumentoSerializer
    parser_classes = [MultiPartParser]

    def get_queryset(self):
        projeto_pk = self.kwargs.get("projeto_pk")
        etapa_pk = self.kwargs.get("etapa_pk")
        return DocumentoService.listar(projeto_pk, etapa_pk)

    def perform_create(self, serializer):
        projeto_pk = self.kwargs.get("projeto_pk")
        etapa_pk = self.kwargs.get("etapa_pk")
        etapa = get_object_or_404(EtapaProjeto, pk=etapa_pk, projeto_id=projeto_pk)

        titulo = serializer.validated_data.get("titulo")
        url = serializer.validated_data.get("url")
        documento = DocumentoService.criar_documento(titulo, url, etapa)
        serializer.instance = documento

    def perform_update(self, serializer):
        titulo = serializer.validated_data.get("titulo")
        url = serializer.validated_data.get("url")
        documento = DocumentoService.atualizar_documento(
            serializer.instance.id,
            titulo=titulo,
            arquivo=url,
        )
        serializer.instance = documento

    def perform_destroy(self, instance):
        DocumentoService.deletar_documento(instance.id)