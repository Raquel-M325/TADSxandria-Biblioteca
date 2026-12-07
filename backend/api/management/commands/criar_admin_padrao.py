from django.core.management.base import BaseCommand
from api.models import Usuario


class Command(BaseCommand):
    help = "Cria um usuário administrador padrão caso ainda não exista nenhum administrador."

    def handle(self, *args, **options):
        if Usuario.objects.filter(perfil="administrador").exists():
            self.stdout.write("Já existe um usuário administrador cadastrado; admin padrão ignorado.")
            return

        usuario = Usuario.objects.create_superuser(
            email="admin@tadsxandria.com",
            password="12345678",
            nome="admin",
            login="admin",
            perfil="administrador",
        )
        self.stdout.write(
            self.style.SUCCESS(
                f"Usuário administrador padrão criado: {usuario.email} (login: {usuario.login})"
            )
        )
