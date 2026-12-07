from django.apps import AppConfig


class ApiConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "api"

    def ready(self):
        from api.signals import (
            atualizar_avaliacao_geral_projeto,
            avaliacao_alterada,
        )

        avaliacao_alterada.connect(
            atualizar_avaliacao_geral_projeto,
            dispatch_uid="api_atualizar_avaliacao_geral_projeto",
        )
