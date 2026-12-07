from api.models import Documento
from rest_framework.exceptions import ValidationError as DrfValidationError
from django.core.files.base import File

def validar_documento_titulo(titulo: str):
    if not titulo or len(titulo) > 255:
        raise DrfValidationError({"titulo": "Título inexistente ou maior que 255 caracteres"})

def validar_documento_arquivo(arquivo: File):
    if not arquivo:
        raise DrfValidationError({"arquivo": "Insira um arquivo"})

    if hasattr(arquivo, 'size') and arquivo.size == 0:
        raise DrfValidationError({"arquivo": "Arquivo vazio"})

class DocumentoService:

    @staticmethod
    def listar(projeto_pk, etapa_pk):
        return Documento.objects.filter(etapa_id=etapa_pk, etapa__projeto_id=projeto_pk)

    @staticmethod
    def pesquisar_por_id(id):
        try:
            return Documento.objects.get(id=id)
        except Documento.DoesNotExist:
            raise DrfValidationError({"Documento": "Documento não encontrada"})

    @staticmethod
    def criar_documento(titulo: str, arquivo: File, etapa):

        validar_documento_titulo(titulo)
        validar_documento_arquivo(arquivo)

        return Documento.objects.create(titulo=titulo, url=arquivo, etapa=etapa)

    @staticmethod
    def deletar_documento(id):

        documento = DocumentoService.pesquisar_por_id(id)
        documento.delete()

    @staticmethod
    def atualizar_documento(id: int, titulo: str = None, arquivo=None):

        documento = DocumentoService.pesquisar_por_id(id)
        if titulo is not None:
            validar_documento_titulo(titulo)
            documento.titulo = titulo

        if arquivo is not None:
            validar_documento_arquivo(arquivo)
            documento.url = arquivo

        documento.save()
        return documento