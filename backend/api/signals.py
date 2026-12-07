from django.db import transaction
from django.db.models import Avg
from django.dispatch import Signal

from api.models import Avaliacao

avaliacao_alterada = Signal()


def atualizar_avaliacao_geral_projeto(sender, projeto, **kwargs):
    """Observador responsável por recalcular a avaliação geral do projeto."""
    with transaction.atomic():
        media = Avaliacao.objects.filter(projeto=projeto).aggregate(
            media=Avg("nota")
        )["media"]

        projeto.avaliacao_geral = round(media, 1) if media is not None else 0.0
        projeto.save(update_fields=["avaliacao_geral"])
