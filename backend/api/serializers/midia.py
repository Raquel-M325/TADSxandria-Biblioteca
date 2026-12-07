from rest_framework import serializers
from api.models import Midia


class MidiaSerializer(serializers.ModelSerializer):

    class Meta:
        model = Midia
        fields = [
            "id",
            "etapa",
            "url",
            "principal",
        ]
        read_only_fields = ["id", "etapa"]