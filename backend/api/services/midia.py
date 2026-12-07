from api.models import Midia


class MidiaService:

    @staticmethod
    def listar(projeto_pk, etapa_pk):
        return Midia.objects.filter(etapa_id=etapa_pk, etapa__projeto_id=projeto_pk)

    @staticmethod
    def buscar(id, projeto_pk, etapa_pk):
        return Midia.objects.get(id=id, etapa_id=etapa_pk, etapa__projeto_id=projeto_pk)

    @staticmethod
    def criar(dados, etapa):
        return Midia.objects.create(**dados, etapa=etapa)

    @staticmethod
    def atualizar(midia, dados):
        for campo, valor in dados.items():
            setattr(midia, campo, valor)

        midia.save()
        return midia

    @staticmethod
    def deletar(midia):
        midia.delete()