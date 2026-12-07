from api.models import Tecnologia
from rest_framework.exceptions import ValidationError as DrfValidationError
from django.core.files.base import File

def validar_tecnologia_icone(icone: File):
    if not icone:
        raise DrfValidationError({"icone": "Insira um arquivo de imagem para o icone"})
    else:
        if hasattr(icone, 'size') and icone.size == 0:
            raise DrfValidationError({"icone": "Arquivo de imagem vazio"})

def validar_tecnologia_nome(nome: str):
    if not nome or len(nome) > 255:
        raise DrfValidationError({"nome" : "Nome inválido maior que 255 caracteres ou inexistente"})

class TecnologiaService:
    @staticmethod
    def pesquisar_todos():
        return Tecnologia.objects.all()

    @staticmethod
    def pesquisar_por_id(id):
        try:
            tecnologia = Tecnologia.objects.get(id=id)
        except Tecnologia.DoesNotExist:
            raise DrfValidationError({"Tecnologia": "Tecnologia não encontrada"})

        return tecnologia

    @staticmethod
    def criar_tecnologia(nome : str, icone: File):

        validar_tecnologia_nome(nome)
        validar_tecnologia_icone(icone)

        return Tecnologia.objects.create(nome=nome, icone=icone)

    @staticmethod
    def deletar_tecnologia(id):

        tecnologia = TecnologiaService.pesquisar_por_id(id)
        tecnologia.delete()

    @staticmethod
    def atualizar_tecnologia(id: int, nome: str, icone = None):

        tecnologia = TecnologiaService.pesquisar_por_id(id)

        validar_tecnologia_nome(nome)
        tecnologia.nome = nome

        if icone is not None:
            validar_tecnologia_icone(icone)
            tecnologia.icone = icone

        tecnologia.save()
        return tecnologia



