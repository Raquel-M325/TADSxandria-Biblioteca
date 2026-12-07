from django.db import migrations

INDICES_GIN_FTS = (
    (
        "idx_projetos_busca_gin",
        "projetos",
        "to_tsvector('portuguese'::regconfig, COALESCE(titulo, '') || ' ' || COALESCE(descricao, '') || ' ' || COALESCE(resumo, ''))",
    ),
    (
        "idx_etapas_projeto_descricao_complementar_gin",
        "etapas_projeto",
        "to_tsvector('portuguese'::regconfig, COALESCE(descricao_complementar, ''))",
    ),
    (
        "idx_avaliacoes_comentario_gin",
        "avaliacoes",
        "to_tsvector('portuguese'::regconfig, COALESCE(comentario, ''))",
    ),
    (
        "idx_logs_atividade_busca_gin",
        "logs_atividade",
        "to_tsvector('portuguese'::regconfig, COALESCE(entidade, '') || ' ' || COALESCE(usuario, '') || ' ' || COALESCE(detalhes, ''))",
    ),
)


def criar_indices_gin(apps, schema_editor):
    with schema_editor.connection.cursor() as cursor:
        for nome_indice, tabela, expressao in INDICES_GIN_FTS:
            cursor.execute(
                f"""
                CREATE INDEX IF NOT EXISTS {nome_indice}
                ON {tabela}
                USING GIN ({expressao});
                """
            )


def remover_indices_gin(apps, schema_editor):
    with schema_editor.connection.cursor() as cursor:
        for nome_indice, _, _ in INDICES_GIN_FTS:
            cursor.execute(f"DROP INDEX IF EXISTS {nome_indice};")


class Migration(migrations.Migration):

    dependencies = [
        ("api", "0006_triggers_log_atividade"),
    ]

    operations = [
        migrations.RunPython(criar_indices_gin, remover_indices_gin),
    ]
