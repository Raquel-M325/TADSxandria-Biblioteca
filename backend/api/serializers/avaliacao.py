from rest_framework import serializers
from api.models import Avaliacao

class AvaliacaoSerializer(serializers.ModelSerializer):
    usuario_nome = serializers.CharField(
        source="usuario.nome",
        read_only=True
    )

    projeto_titulo = serializers.CharField(
        source="projeto.titulo",
        read_only=True
    )

    class Meta:
        model = Avaliacao
        fields = [
            "id",
            "usuario",
            "usuario_nome",
            "projeto",
            "projeto_titulo",
            "nota",
            "comentario"
        ]
        read_only_fields = ["id", "projeto"]