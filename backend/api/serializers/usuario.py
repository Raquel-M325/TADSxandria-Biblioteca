from rest_framework import serializers
from api.models import Usuario


class UsuarioSerializer(serializers.ModelSerializer):
    senha = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = Usuario
        fields = [
            "id",
            "nome",
            "email",
            "matricula",
            "login",
            "perfil",
            "senha",
            "pendente_aprovacao_orientador",
        ]
        read_only_fields = ["id"]

    def validate_matricula(self, value):
        if value is not None and not value.strip():
            return None
        return value
