import jwt
from django.conf import settings
from django.db import connection


class AuditUserContextMiddleware:
    """Informa o email do usuário autenticado via JWT para as triggers do PostgreSQL."""

    METODOS_ESCRITA = {"POST", "PUT", "PATCH", "DELETE"}

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.method not in self.METODOS_ESCRITA:
            return self.get_response(request)

        email = self._extrair_email_jwt(request)
        if not email:
            return self.get_response(request)

        with connection.cursor() as cursor:
            cursor.execute("SELECT set_config('app.current_user', %s, false);", [email])

        try:
            return self.get_response(request)
        finally:
            try:
                with connection.cursor() as cursor:
                    cursor.execute("SELECT set_config('app.current_user', '', false);")
            except Exception:
                pass

    def _extrair_email_jwt(self, request) -> str | None:
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return None

        token = auth_header[7:].strip()
        if not token:
            return None

        try:
            payload = jwt.decode(
                token,
                settings.SECRET_KEY,
                algorithms=["HS256"],
            )
            email = (payload.get("email") or "").strip()
            return email or None
        except jwt.InvalidTokenError:
            return None
