from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema, OpenApiParameter
from rest_framework import viewsets

from api.models import EtapaProjeto, Participacao
from api.serializers.participacao import ParticipacaoSerializer
from api.services.participacao import ParticipacaoService


@extend_schema(tags=["Participações"])
class ParticipacaoViewSet(viewsets.ModelViewSet):
    queryset = Participacao.objects.all()
    serializer_class = ParticipacaoSerializer

    @extend_schema(
        parameters=[
            OpenApiParameter(
                name="usuario",
                description="Busca as participações com base no ID do usuário.",
                required=False,
                type=str,
            ),
        ],
    )
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    def get_queryset(self):
        filtros = {
            "projeto_pk": self.kwargs.get("projeto_pk"),
            "etapa_projeto": self.kwargs.get("etapa_pk"),
            "usuario": self.request.query_params.get("usuario"),
        }
        return ParticipacaoService.listar(filtros)

    def perform_create(self, serializer):
        projeto_pk = self.kwargs.get("projeto_pk")
        etapa_pk = self.kwargs.get("etapa_pk")
        etapa = get_object_or_404(
            EtapaProjeto, pk=etapa_pk, projeto_id=projeto_pk
        )
        participacao = ParticipacaoService.criar(
            serializer.validated_data, etapa
        )
        serializer.instance = participacao

    def perform_update(self, serializer):
        participacao = ParticipacaoService.atualizar(
            serializer.instance, serializer.validated_data
        )
        serializer.instance = participacao

    def perform_destroy(self, instance):
        ParticipacaoService.deletar(instance)
