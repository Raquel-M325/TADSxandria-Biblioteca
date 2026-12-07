from rest_framework import serializers
from api.models import LogAtividade

ROTULOS_ENTIDADE = {
    "Usuario": ("Usuário", "o"),
    "Projeto": ("Projeto", "o"),
    "Categoria": ("Categoria", "a"),
    "Plataforma": ("Plataforma", "a"),
    "EtapaProjeto": ("Etapa de Projeto", "a"),
    "Midia": ("Mídia", "a"),
    "Tecnologia": ("Tecnologia", "a"),
    "Participacao": ("Participação", "a"),
    "Avaliacao": ("Avaliação", "a"),
    "Documento": ("Documento", "o"),
}

VERBOS_ACAO = {
    "criacao": ("Cadastrado", "Cadastrada"),
    "atualizacao": ("Atualizado", "Atualizada"),
    "remocao": ("Removido", "Removida"),
}


class LogAtividadeSerializer(serializers.ModelSerializer):
    acao_label = serializers.CharField(source="get_acao_display", read_only=True)
    titulo_acao = serializers.SerializerMethodField()

    class Meta:
        model = LogAtividade
        fields = [
            "id",
            "acao",
            "acao_label",
            "titulo_acao",
            "entidade",
            "objeto_id",
            "usuario",
            "detalhes",
            "dados_anteriores",
            "dados_novos",
            "criado_em",
        ]
        read_only_fields = fields

    def get_titulo_acao(self, obj: LogAtividade) -> str:
        nome, genero = ROTULOS_ENTIDADE.get(obj.entidade, (obj.entidade, "o"))
        verbos = VERBOS_ACAO.get(obj.acao)
        if not verbos:
            return f"{nome} ({obj.get_acao_display()})"
        verbo = verbos[1] if genero == "a" else verbos[0]
        return f"{nome} {verbo}"
