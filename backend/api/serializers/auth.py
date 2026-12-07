from rest_framework import serializers
from api.models import Usuario


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    senha = serializers.CharField(write_only=True)


class RecuperarSenhaSerializer(serializers.Serializer):
    email = serializers.EmailField()
    novaSenha = serializers.CharField(write_only=True, min_length=8)
    confirmarNovaSenha = serializers.CharField(write_only=True)

    def validate(self, attrs):
        if attrs["novaSenha"] != attrs["confirmarNovaSenha"]:
            raise serializers.ValidationError({
                "confirmarNovaSenha": "As senhas não coincidem."
            })

        return attrs

    def validate_email(self, value):
        if not Usuario.objects.filter(email=value).exists():
            raise serializers.ValidationError(
                "Não existe uma conta cadastrada com esse e-mail."
            )

        return value