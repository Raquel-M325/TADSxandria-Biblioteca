from rest_framework import serializers
from api.models import Plataforma

class PlataformaSerializer(serializers.ModelSerializer):

    class Meta:
        model = Plataforma
        fields = ["id", "nome", "icone"]
        read_only_fields = ["id"]