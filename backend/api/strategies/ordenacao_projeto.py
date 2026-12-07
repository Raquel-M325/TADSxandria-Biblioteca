from abc import ABC, abstractmethod
from django.db.models import QuerySet


class OrdenacaoProjetoStrategy(ABC):
    """Interface Strategy para algoritmos de ordenação de projetos."""

    @abstractmethod
    def ordenar(self, queryset: QuerySet) -> QuerySet:
        raise NotImplementedError


class OrdenacaoRecentesStrategy(OrdenacaoProjetoStrategy):
    """Ordena projetos do mais recente para o mais antigo."""

    def ordenar(self, queryset: QuerySet) -> QuerySet:
        return queryset.order_by("-data_criacao")


class OrdenacaoAntigosStrategy(OrdenacaoProjetoStrategy):
    """Ordena projetos do mais antigo para o mais recente."""

    def ordenar(self, queryset: QuerySet) -> QuerySet:
        return queryset.order_by("data_criacao")


class OrdenacaoAvaliacaoStrategy(OrdenacaoProjetoStrategy):
    """Ordena projetos pela maior avaliação geral, desempatando pelos mais recentes."""

    def ordenar(self, queryset: QuerySet) -> QuerySet:
        return queryset.order_by("-avaliacao_geral", "-data_criacao")


class OrdenadorProjetos:
    """Contexto do padrão Strategy que delega a ordenação para a estratégia selecionada."""

    ESTRATEGIAS: dict[str, type[OrdenacaoProjetoStrategy]] = {
        "recentes": OrdenacaoRecentesStrategy,
        "antigos": OrdenacaoAntigosStrategy,
        "avaliacao": OrdenacaoAvaliacaoStrategy,
    }

    def __init__(self, estrategia: OrdenacaoProjetoStrategy | None = None):
        self._estrategia = estrategia or OrdenacaoRecentesStrategy()

    @classmethod
    def por_criterio(cls, criterio: str) -> "OrdenadorProjetos":
        chave = (criterio or "recentes").strip().lower()
        estrategia_cls = cls.ESTRATEGIAS.get(chave, OrdenacaoRecentesStrategy)
        return cls(estrategia_cls())

    def definir_estrategia(self, estrategia: OrdenacaoProjetoStrategy) -> None:
        self._estrategia = estrategia

    def executar(self, queryset: QuerySet) -> QuerySet:
        return self._estrategia.ordenar(queryset)
