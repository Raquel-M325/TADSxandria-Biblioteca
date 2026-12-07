from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("api", "0004_remove_etapaprojeto_documentos_and_more"),
    ]

    operations = [
        migrations.CreateModel(
            name="LogAtividade",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        unique=True,
                    ),
                ),
                (
                    "acao",
                    models.CharField(
                        choices=[
                            ("criacao", "Criação"),
                            ("atualizacao", "Atualização"),
                            ("remocao", "Remoção"),
                        ],
                        db_index=True,
                        max_length=20,
                    ),
                ),
                ("entidade", models.CharField(db_index=True, max_length=50)),
                ("objeto_id", models.BigIntegerField()),
                ("usuario", models.CharField(blank=True, max_length=255, null=True)),
                ("detalhes", models.TextField(blank=True, default="")),
                ("dados_anteriores", models.JSONField(blank=True, null=True)),
                ("dados_novos", models.JSONField(blank=True, null=True)),
                ("criado_em", models.DateTimeField(auto_now_add=True, db_index=True)),
            ],
            options={
                "verbose_name": "Log de Atividade",
                "verbose_name_plural": "Logs de Atividade",
                "db_table": "logs_atividade",
                "ordering": ["-criado_em", "-id"],
            },
        ),
    ]
