from api.models import Categoria


class CategoriaService:

    @staticmethod
    def listar():
        return Categoria.objects.all().order_by("-id")

    @staticmethod
    def criar(dados):
        return Categoria.objects.create(**dados)
