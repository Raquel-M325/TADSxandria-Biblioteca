from api.models import Plataforma

class PlataformaService():

    @staticmethod
    def listar():
        return Plataforma.objects.all().order_by("nome")

    @staticmethod
    def criar(dados):
        return Plataforma.objects.create(**dados)

    @staticmethod
    def atualizar(plataforma, dados):
        for chave, elemento in dados.items():
            setattr(plataforma, chave, elemento)
        plataforma.save()
        return plataforma

    @staticmethod
    def deletar(plataforma):
        plataforma.delete()