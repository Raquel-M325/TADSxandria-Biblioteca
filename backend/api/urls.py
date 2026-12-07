from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_nested.routers import NestedDefaultRouter
from api.viewsets.midia import MidiaViewSet
from api.viewsets.auth import AuthViewSet

from .viewsets import (
    ProjetoViewSet,
    CategoriaViewSet,
    DocumentoViewSet,
    TecnologiaViewSet,
    EtapaProjetoViewSet,
    UsuarioViewSet,
    ParticipacaoViewSet,
    AvaliacaoViewSet,
    PlataformaViewSet,
    LogAtividadeViewSet,
    UsuarioProjetoViewSet
)

router = DefaultRouter()


router.register(r"projetos", ProjetoViewSet, basename="projeto")
router.register(r"categorias", CategoriaViewSet, basename="categoria")
router.register(r"usuarios", UsuarioViewSet, basename="usuario")
router.register(r"plataformas", PlataformaViewSet, basename="plataforma")
router.register(r"tecnologias", TecnologiaViewSet, basename="tecnologia")
router.register(r"logs", LogAtividadeViewSet, basename="log")
router.register(r"auth", AuthViewSet, basename="auth")

# Rotas aninhadas de Projeto
projeto_router = NestedDefaultRouter(
    router,
    r"projetos",
    lookup="projeto",
)

projeto_router.register(
    r"etapas",
    EtapaProjetoViewSet,
    basename="projeto-etapas",
)

projeto_router.register(
    r"avaliacoes",
    AvaliacaoViewSet,
    basename="projeto-avaliacoes",
)

# Rotas aninhadas de etapa projeto

etapa_router = NestedDefaultRouter(
    projeto_router,
    r"etapas",
    lookup = "etapa"
)

#Usuarios
usuario_router = NestedDefaultRouter(
    router,
    r"usuarios",
    lookup="usuario",
)

usuario_router.register(
    r"projetos",
    UsuarioProjetoViewSet,
    basename="usuario-projetos",
)

etapa_router.register(r'midias', MidiaViewSet, basename='etapa-midias')
etapa_router.register(r'documentos', DocumentoViewSet, basename='etapa-docs')
etapa_router.register(r'participacoes', ParticipacaoViewSet, basename='etapa-participacoes')

urlpatterns = [
    path("", include(router.urls)),
    path("", include(projeto_router.urls)),
    path("", include(etapa_router.urls)),
    path("", include(usuario_router.urls)),
]
