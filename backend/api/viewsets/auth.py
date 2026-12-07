from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from drf_spectacular.utils import extend_schema

from api.serializers.auth import LoginSerializer, RecuperarSenhaSerializer
from api.facades.auth_facade import AuthFacade


class AuthViewSet(viewsets.ViewSet):
    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(request=LoginSerializer)
    @action(detail=False, methods=["post"], url_path="login")
    def login(self, request):
        serializer = LoginSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        resultado = AuthFacade.login(
            email=serializer.validated_data["email"],
            senha=serializer.validated_data["senha"]
        )

        return Response(resultado, status=status.HTTP_200_OK)

    @extend_schema(request=RecuperarSenhaSerializer)
    @action(detail=False, methods=["put"], url_path="recuperar-senha")
    def recuperar_senha(self, request):
        serializer = RecuperarSenhaSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        AuthFacade.recuperar_senha(
            email=serializer.validated_data["email"],
            nova_senha=serializer.validated_data["novaSenha"]
        )

        return Response(
            {"message": "SENHA ALTERADA COM SUCESSO."},
            status=status.HTTP_200_OK
        )