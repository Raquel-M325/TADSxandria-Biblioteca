from django.contrib import admin
from . import models

admin.site.register(models.Usuario)
admin.site.register(models.Tecnologia)
admin.site.register(models.Plataforma)
admin.site.register(models.Categoria)
admin.site.register(models.Documento)
admin.site.register(models.Midia)

admin.site.register(models.Projeto)
admin.site.register(models.EtapaProjeto)

admin.site.register(models.Avaliacao)
admin.site.register(models.Participacao)