from django.contrib.postgres.search import SearchQuery, SearchVector
from api.models import LogAtividade


class LogAtividadeService:

    @staticmethod
    def listar(filtros=None):
        queryset = LogAtividade.objects.all().order_by("-criado_em", "-id")

        if not filtros:
            return queryset

        acao = (filtros.get("acao") or "").strip().lower()
        if acao in ("criacao", "atualizacao", "remocao"):
            queryset = queryset.filter(acao=acao)

        entidade = (filtros.get("entidade") or "").strip()
        if entidade:
            queryset = queryset.filter(entidade__iexact=entidade)

        termos = (filtros.get("termos") or "").strip()
        if termos:
            vetor = SearchVector("entidade", "usuario", "detalhes", config="portuguese")
            consulta = SearchQuery(termos, config="portuguese")
            queryset = queryset.annotate(busca=vetor).filter(busca=consulta)

        limite = filtros.get("limit")
        if limite:
            try:
                limite_int = int(limite)
                if limite_int > 0:
                    queryset = queryset[:limite_int]
            except (TypeError, ValueError):
                pass

        return queryset
