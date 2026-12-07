from rest_framework import serializers
from api.models import EtapaProjeto, Usuario, Midia, Documento, Plataforma, Tecnologia


class EtapaProjetoSerializer(serializers.ModelSerializer):
    projeto_titulo = serializers.CharField(
        source="projeto.titulo",
        read_only = True
    )

    orientador_nome = serializers.CharField(
        source = "orientador.nome",
        read_only = True
    )

    tecnologias_nomes = serializers.StringRelatedField(
        source = "tecnologias",
        many = True,
        read_only = True
    )

    plataformas_nomes = serializers.StringRelatedField(
        source = "plataformas",
        many = True,
        read_only = True
    )

    midias_urls = serializers.SerializerMethodField()

    documentos_urls = serializers.SerializerMethodField()

    class Meta:
        model = EtapaProjeto
        fields = [
            "id",
            "projeto",
            "projeto_titulo",
            "orientador",
            "orientador_nome",
            "fase",
            "status",
            "descricao_complementar",
            "tecnologias",
            "tecnologias_nomes",
            "plataformas",
            "plataformas_nomes",
            "midias_urls",
            "documentos_urls",
            "data_publicacao",
            "data_finalizacao",
            "repositorio",
        ]
        read_only_fields = ["id", "projeto"]


    def to_internal_value(self, data):

        campos_ids = [
            "tecnologias_ids",
            "plataformas_ids",
        ]

        data = data.copy()

        for campo in campos_ids:

            if campo in data:
                valores = (
                    data.getlist(campo)
                    if hasattr(data, "getlist")
                    else [data[campo]]
                )
                ids = [
                    item.strip()
                    for valor in valores
                    for item in str(valor).split(",")
                    if item.strip()
                ]
                data = data.copy()
                if hasattr(data, "setlist"):
                    data.setlist(campo, ids)
                else:
                    data[campo] = ids

        return super().to_internal_value(data)

    def get_documentos_urls(self, obj):
        urls = []
        for doc in obj.documentos.all():
            if doc.url:
                urls.append(doc.url.url)
        return urls

    def get_midias_urls(self, obj):
            urls = []
            for mid in obj.midias.all():
                if mid.url:
                    urls.append(mid.url.url)
            return urls

    def create(self, validated_data):
        dados_etapaprojeto = {
            "projeto": validated_data["projeto"].id,
            "orientador": validated_data["orientador"].id,
            "fase": validated_data["fase"],
            "status": validated_data["status"],
            "descricao_complementar": validated_data.get(
                "descricao_complementar", ""
            ),
            "data_publicacao": validated_data["data_publicacao"],
            "data_finalizacao": validated_data.get("data_finalizacao"),
            "repositorio": validated_data.get("repositorio"),
            "tecnologias": [
                item.id
                for item in validated_data.get("tecnologias", [])
            ],
            "plataformas": [
                item.id
                for item in validated_data.get("plataformas", [])
            ],
        }

        return EtapaProjetoService.criar(dados_etapaprojeto)
