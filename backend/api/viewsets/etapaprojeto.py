from django.shortcuts import get_object_or_404
from rest_framework import viewsets
from drf_spectacular.utils import extend_schema

from api.models import Projeto
from api.serializers import EtapaProjetoSerializer
from api.services import EtapaProjetoService
from api.facades.etapa_projeto_facade import EtapaProjetoFacade


@extend_schema(tags=["Etapas do Projeto"])
class EtapaProjetoViewSet(viewsets.ModelViewSet):

    serializer_class = EtapaProjetoSerializer

    def get_queryset(self):
        return EtapaProjetoFacade.listar_etapas_por_projeto(
            self.kwargs["projeto_pk"]
        )
    
    def perform_create(self, serializer):
        projeto = get_object_or_404(
            Projeto,
            pk=self.kwargs["projeto_pk"],
        )

        dados = serializer.validated_data.copy()
        dados["projeto"] = projeto.pk

        if "orientador" in dados:
            dados["orientador"] = dados["orientador"].pk

        serializer.instance = EtapaProjetoFacade.cadastrar_etapa_projeto(dados)

    def perform_update(self, serializer):
        serializer.instance = EtapaProjetoFacade.atualizar_etapa_projeto(
            projeto_id=self.kwargs["projeto_pk"],
            etapa_projeto_id=serializer.instance.pk,
            dados=serializer.validated_data,
        )

    def perform_destroy(self, instance):
        EtapaProjetoFacade.excluir_etapa_projeto(
            projeto_id=self.kwargs["projeto_pk"],
            etapa_projeto_id=instance.pk,
        )

    def perform_create(self, serializer):
        projeto = get_object_or_404(
            Projeto,
            pk=self.kwargs["projeto_pk"],
        )

        dados = serializer.validated_data.copy()
        dados["projeto"] = projeto.pk

        if "orientador" in dados:
            dados["orientador"] = dados["orientador"].pk

        serializer.instance = EtapaProjetoFacade.cadastrar_etapa_projeto(dados)