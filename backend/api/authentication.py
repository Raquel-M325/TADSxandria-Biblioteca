
import jwt

from django.conf import settings
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed

from api.models import Usuario


class JWTAuthentication(BaseAuthentication):

    def authenticate(self, request):
        authorization = request.headers.get("Authorization")

        if not authorization:
            return None

        partes = authorization.split()

        if len(partes) != 2 or partes[0].lower() != "bearer":
            raise AuthenticationFailed("Token inválido.")

        token = partes[1]

        try:
            payload = jwt.decode(
                token,
                settings.SECRET_KEY,
                algorithms=["HS256"]
            )
        except jwt.ExpiredSignatureError:
            raise AuthenticationFailed("Token expirado.")
        except jwt.InvalidTokenError:
            raise AuthenticationFailed("Token inválido.")

        try:
            usuario = Usuario.objects.get(id=payload["user_id"])
        except (Usuario.DoesNotExist, KeyError):
            raise AuthenticationFailed("Usuário não encontrado.")

        return (usuario, None)
