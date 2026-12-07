from django.db import migrations

TABELAS_MONITORADAS = (
    "usuarios",
    "projetos",
    "categorias",
    "plataformas",
    "etapas_projeto",
    "midias",
    "tecnologias",
    "participacoes",
    "avaliacoes",
    "documento",
)

SQL_TRIGGER = """
CREATE OR REPLACE FUNCTION registrar_log()
RETURNS TRIGGER AS $$
DECLARE
    v_acao VARCHAR(20);
    v_entidade VARCHAR(50);
    v_objeto_id BIGINT;
    v_usuario VARCHAR(255);
    v_usuario_ctx VARCHAR(255);
    v_detalhes TEXT;
    v_dados_anteriores JSONB := NULL;
    v_dados_novos JSONB := NULL;
    v_row JSONB;
    v_projeto_titulo TEXT;
    v_perfil_label TEXT;
    v_fase_label TEXT;
    v_status_label TEXT;
    v_tipo_label TEXT;
    v_senha_alterada BOOLEAN := FALSE;
BEGIN
    IF TG_OP = 'INSERT' THEN
        v_acao := 'criacao';
        v_dados_novos := to_jsonb(NEW);
    ELSIF TG_OP = 'UPDATE' THEN
        v_acao := 'atualizacao';
        v_dados_anteriores := to_jsonb(OLD);
        v_dados_novos := to_jsonb(NEW);
    ELSIF TG_OP = 'DELETE' THEN
        v_acao := 'remocao';
        v_dados_anteriores := to_jsonb(OLD);
    ELSE
        RETURN NULL;
    END IF;

    IF TG_TABLE_NAME = 'usuarios' THEN
        IF TG_OP = 'UPDATE' THEN
            v_senha_alterada := (v_dados_anteriores->>'password') IS DISTINCT FROM (v_dados_novos->>'password');
        END IF;
        IF v_dados_anteriores IS NOT NULL THEN
            v_dados_anteriores := v_dados_anteriores - 'password';
        END IF;
        IF v_dados_novos IS NOT NULL THEN
            v_dados_novos := v_dados_novos - 'password';
        END IF;
    END IF;

    IF TG_OP = 'UPDATE' AND v_dados_anteriores = v_dados_novos AND NOT v_senha_alterada THEN
        RETURN NULL;
    END IF;

    v_row := COALESCE(v_dados_novos, v_dados_anteriores);
    v_objeto_id := COALESCE(NULLIF(v_row->>'id', '')::BIGINT, 0);
    v_usuario_ctx := NULLIF(BTRIM(COALESCE(current_setting('app.current_user', true), '')), '');
    v_usuario := v_usuario_ctx;

    CASE TG_TABLE_NAME
        WHEN 'usuarios' THEN
            v_entidade := 'Usuario';
            v_perfil_label := CASE v_row->>'perfil'
                WHEN 'administrador' THEN 'Administrador'
                WHEN 'orientador' THEN 'Orientador'
                ELSE 'Comum'
            END;
            v_usuario := COALESCE(v_usuario_ctx, NULLIF(v_row->>'email', ''));
            v_detalhes := 'Login: ' || COALESCE(NULLIF(v_row->>'login', ''), '-')
                || ' • Perfil: ' || v_perfil_label
                || CASE WHEN v_senha_alterada THEN ' • Senha alterada' ELSE '' END;

        WHEN 'projetos' THEN
            v_entidade := 'Projeto';
            v_detalhes := 'Projeto: ' || COALESCE(NULLIF(v_row->>'titulo', ''), '#' || v_objeto_id);

        WHEN 'categorias' THEN
            v_entidade := 'Categoria';
            v_detalhes := 'Categoria: ' || COALESCE(NULLIF(v_row->>'nome', ''), '#' || v_objeto_id);

        WHEN 'plataformas' THEN
            v_entidade := 'Plataforma';
            v_detalhes := 'Plataforma: ' || COALESCE(NULLIF(v_row->>'nome', ''), '#' || v_objeto_id);

        WHEN 'tecnologias' THEN
            v_entidade := 'Tecnologia';
            v_detalhes := 'Tecnologia: ' || COALESCE(NULLIF(v_row->>'nome', ''), '#' || v_objeto_id);

        WHEN 'etapas_projeto' THEN
            v_entidade := 'EtapaProjeto';
            SELECT titulo
            INTO v_projeto_titulo
            FROM projetos
            WHERE id = NULLIF(v_row->>'projeto_id', '')::BIGINT;

            v_fase_label := CASE v_row->>'fase'
                WHEN 'web' THEN 'Web'
                WHEN 'distribuido' THEN 'Distribuído'
                WHEN 'corporativo' THEN 'Corporativo'
                ELSE COALESCE(v_row->>'fase', '-')
            END;
            v_status_label := CASE v_row->>'status'
                WHEN 'finalizado' THEN 'Finalizado'
                WHEN 'abandonado' THEN 'Abandonado'
                ELSE 'Em andamento'
            END;
            v_detalhes := 'Etapa ' || v_fase_label
                || ' — Projeto: ' || COALESCE(v_projeto_titulo, '#' || COALESCE(v_row->>'projeto_id', '?'))
                || ' (' || v_status_label || ')';

        WHEN 'midias' THEN
            v_entidade := 'Midia';
            SELECT p.titulo
            INTO v_projeto_titulo
            FROM etapas_projeto ep
            LEFT JOIN projetos p ON p.id = ep.projeto_id
            WHERE ep.id = NULLIF(v_row->>'etapa_id', '')::BIGINT;

            v_detalhes := 'Mídia: ' || COALESCE(NULLIF(v_row->>'url', ''), '#' || v_objeto_id)
                || CASE WHEN v_projeto_titulo IS NOT NULL THEN ' — Projeto: ' || v_projeto_titulo ELSE '' END;

        WHEN 'documento' THEN
            v_entidade := 'Documento';
            SELECT p.titulo
            INTO v_projeto_titulo
            FROM etapas_projeto ep
            LEFT JOIN projetos p ON p.id = ep.projeto_id
            WHERE ep.id = NULLIF(v_row->>'etapa_id', '')::BIGINT;

            v_detalhes := 'Documento: ' || COALESCE(NULLIF(v_row->>'titulo', ''), '#' || v_objeto_id)
                || CASE WHEN v_projeto_titulo IS NOT NULL THEN ' — Projeto: ' || v_projeto_titulo ELSE '' END;

        WHEN 'participacoes' THEN
            v_entidade := 'Participacao';
            SELECT p.titulo
            INTO v_projeto_titulo
            FROM etapas_projeto ep
            LEFT JOIN projetos p ON p.id = ep.projeto_id
            WHERE ep.id = NULLIF(v_row->>'etapa_projeto_id', '')::BIGINT;

            v_tipo_label := CASE v_row->>'tipo'
                WHEN 'coorientador' THEN 'Coorientador'
                ELSE 'Orientando'
            END;
            v_detalhes := 'Participação (' || v_tipo_label || ')'
                || CASE WHEN v_projeto_titulo IS NOT NULL THEN ' — Projeto: ' || v_projeto_titulo ELSE '' END;

        WHEN 'avaliacoes' THEN
            v_entidade := 'Avaliacao';
            SELECT titulo
            INTO v_projeto_titulo
            FROM projetos
            WHERE id = NULLIF(v_row->>'projeto_id', '')::BIGINT;

            v_detalhes := 'Nota ' || COALESCE(v_row->>'nota', '-') || '/5 — Projeto: '
                || COALESCE(v_projeto_titulo, '#' || COALESCE(v_row->>'projeto_id', '?'));

        ELSE
            v_entidade := TG_TABLE_NAME;
            v_detalhes := 'Registro #' || v_objeto_id;
    END CASE;

    INSERT INTO logs_atividade (
        acao,
        entidade,
        objeto_id,
        usuario,
        detalhes,
        dados_anteriores,
        dados_novos,
        criado_em
    ) VALUES (
        v_acao,
        v_entidade,
        v_objeto_id,
        v_usuario,
        v_detalhes,
        v_dados_anteriores,
        v_dados_novos,
        NOW()
    );

    RETURN NULL;
END;
$$ LANGUAGE plpgsql;
"""


def criar_triggers(apps, schema_editor):
    with schema_editor.connection.cursor() as cursor:
        cursor.execute(SQL_TRIGGER)
        for tabela in TABELAS_MONITORADAS:
            trigger_nome = f"trg_log_{tabela}"
            cursor.execute(f"DROP TRIGGER IF EXISTS {trigger_nome} ON {tabela};")
            cursor.execute(
                f"""
                CREATE TRIGGER {trigger_nome}
                AFTER INSERT OR UPDATE OR DELETE ON {tabela}
                FOR EACH ROW
                EXECUTE FUNCTION registrar_log();
                """
            )


def remover_triggers(apps, schema_editor):
    with schema_editor.connection.cursor() as cursor:
        for tabela in TABELAS_MONITORADAS:
            trigger_nome = f"trg_log_{tabela}"
            cursor.execute(f"DROP TRIGGER IF EXISTS {trigger_nome} ON {tabela};")
        cursor.execute("DROP FUNCTION IF EXISTS registrar_log();")


class Migration(migrations.Migration):

    dependencies = [
        ("api", "0005_logatividade"),
    ]

    operations = [
        migrations.RunPython(criar_triggers, remover_triggers),
    ]
