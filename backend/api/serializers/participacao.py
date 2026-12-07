from rest_framework import serializers
from api.models import Participacao


class ParticipacaoSerializer(serializers.ModelSerializer):
    usuario_nome = serializers.ReadOnlyField(source='usuario.nome')
    usuario_email = serializers.ReadOnlyField(source='usuario.email')

    class Meta:
        model = Participacao
        fields = ['id', 'ativo', 'tipo', 'etapa_projeto', 'usuario', 'usuario_nome', 'usuario_email']
        read_only_fields = ['id', 'etapa_projeto']
