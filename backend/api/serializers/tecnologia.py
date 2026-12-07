from rest_framework import serializers
from api.models import Tecnologia

class TecnologiaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tecnologia
        fields = '__all__'
        read_only_fields = ['id']