from datetime import datetime, timedelta, timezone

import jwt

from django.conf import settings
from django.contrib.auth import authenticate
from rest_framework.exceptions import AuthenticationFailed, NotFound

from api.models import Usuario


class AuthFacade:

    @staticmethod
    def login(email, senha):

        usuario = Usuario.objects.filter(email=email).first()

        if not usuario:
            raise NotFound("Usuário não encontrado.")

        usuario_autenticado = authenticate(
            email=email,
            password=senha
        )

        if not usuario_autenticado:
            raise AuthenticationFailed("Senha incorreta.")

        agora = datetime.now(timezone.utc)

        payload = {
            "user_id": usuario_autenticado.id,
            "email": usuario_autenticado.email,
            "exp": agora + timedelta(hours=2),
            "iat": agora,
        }

        token = jwt.encode(
            payload,
            settings.SECRET_KEY,
            algorithm="HS256"
        )

        return {
            "token": token,
            "usuario": {
                "id": usuario_autenticado.id,
                "nome": usuario_autenticado.nome,
                "email": usuario_autenticado.email,
                "perfil": usuario_autenticado.perfil,
            }
        }

    @staticmethod
    def recuperar_senha(email, nova_senha):

        usuario = Usuario.objects.filter(email=email).first()

        if not usuario:
            raise NotFound("Usuário não encontrado.")

        usuario.set_password(nova_senha)
        usuario.save()

        return usuario