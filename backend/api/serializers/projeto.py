from rest_framework import serializers
from api.models import Projeto, Categoria, Usuario
from api.services import ProjetoService
from .etapaprojeto import EtapaProjetoSerializer

class ProjetoSerializer(serializers.ModelSerializer):
    categoria_principal_id = serializers.PrimaryKeyRelatedField(
        queryset=Categoria.objects.all(),
        source="categoria_principal",
        write_only=True,
    )

    categorias_secundarias_ids = serializers.PrimaryKeyRelatedField(
        queryset=Categoria.objects.all(),
        source="categorias_secundarias",
        many=True,
        required=False,
        write_only=True,
    )
    # orientador que cadastrou
    usuario_id = serializers.PrimaryKeyRelatedField(
        queryset=Usuario.objects.all(),
        source="usuario",
        write_only=True,
    )

    categoria_principal_nome = serializers.CharField(
        source="categoria_principal.nome",
        read_only=True,
    )

    categorias_secundarias_nomes = serializers.StringRelatedField(
        source="categorias_secundarias",
        many=True,
        read_only=True,
    )

    usuario_nome = serializers.CharField(
        source="usuario.nome",
        read_only=True,
    )

    logotipo = serializers.ImageField(required=False, allow_null=True)
    etapa_atual = EtapaProjetoSerializer(read_only=True)
    class Meta:
        model = Projeto
        fields = [
            "id",
            "titulo",
            "descricao",
            "resumo",
            "avaliacao_geral",
            "data_criacao",
            "logotipo",
            "usuario_id",
            "usuario_nome",
            "equipe_projeto",
            "categoria_principal_id",
            "categoria_principal_nome",
            "categorias_secundarias_ids",
            "categorias_secundarias_nomes",
            "etapa_atual"
        ]
        read_only_fields = ["id", "avaliacao_geral", "data_criacao"]

    def to_internal_value(self, data):
        campo = "categorias_secundarias_ids"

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
