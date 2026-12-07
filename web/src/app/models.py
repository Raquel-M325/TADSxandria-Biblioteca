from django.db import models
from django.contrib.auth.models import AbstractUser
from .manager import UserManager
from django.contrib.auth.hashers import identify_hasher
from django.core.validators import MinValueValidator, MaxValueValidator
from multi_email_field.fields import MultiEmailField

# Create your models here.
#Aqui é colocado os enum dos diagramas
STATUS = [
    ("andamento", "Em Andamento"),
    ("finalizado", "Finalizado"),
    ("abandonado", "Abandonado"),
]

FASE = [
    ("web", "Web"),
    ("distribuido", "Distribuído"),
    ("corporativo", "Corporativo"),
]

PLATAFORMA = [
    ("web", "Web"),
    ("mobile", "Mobile"),
    ("vr", "VR"),
    ("desktop", "Desktop"),
    ("console", "Console"),
]

PERFIL = [
    ("comum", "Comum"),
    ("orientador", "Orientador"),
    ("administrador", "Administrador"),
]

TIPOPARTICIPACAO = [
    ("orientando", "Orientando"),
    ("coorientador", "Coorientador"),
]


class Usuario(AbstractUser):
    """
    Modelo customizado de usuário.
    Estende o AbstractUser do Django para adicionar campos específicos do ReTecer.
    """

    # Campos adicionais podem ser adicionados conforme necessidade

    nome = models.CharField(max_length=255, blank=True)
    email = models.EmailField(unique=True)
    # senha, gerenciado pelo Django
    matricula = models.CharField(max_length=14, blank=True, null=True, unique=True)
    login = models.CharField(max_length=255, blank=True, null=True)
    perfil = models.CharField(max_length=20, choices=PERFIL, default="andamento")


    username = None  # Remove o campo username padrão do AbstractUser
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = UserManager()

    class Meta:
        db_table = "usuarios"
        verbose_name = "Usuário"
        verbose_name_plural = "Usuários"

    def __str__(self):
        return self.email

    def save(self, *args, **kwargs):
        try:
            identify_hasher(self.password)
        except Exception:
            self.set_password(self.password)
        super().save(*args, **kwargs)



class Tecnologia(models.Model):

    nome = models.CharField(max_length=255)
    icone = models.ImageField(upload_to="tecnologias/")

    class Meta:
        db_table = "tecnologias"
        verbose_name = "Tecnologia"
        verbose_name_plural = "Tecnologias"

    def __str__(self):
        return self.nome


class Categoria(models.Model):

    nome = models.CharField(max_length=255)

    class Meta:
        db_table = "categorias"
        verbose_name = "Categoria"
        verbose_name_plural = "Categorias"

    def __str__(self):
        return self.nome


class Projeto(models.Model):

    titulo = models.CharField(max_length=255, unique=True)
    descricao = models.TextField(max_length=500)
    avaliacao = models.FloatField(default=0.0, blank=True, null=True)

    data_criacao = models.DateTimeField()
    data_finalizacao = models.DateTimeField(blank=True, null=True)
    data_publicacao = models.DateTimeField()

    categoria_principal = models.ForeignKey(
        Categoria, on_delete=models.CASCADE, related_name="projetos_principais"
    )
    categorias_secundarias = models.ManyToManyField(
        Categoria,
        related_name="projetos_secundarios",
        blank=True,
    )

    plataforma = models.CharField(max_length=20, choices=PLATAFORMA) #precisa ser observado para diagrama
    resumo = models.TextField(max_length=2000)
    repositorio = models.URLField(max_length=500)
    logotipo = models.ImageField(upload_to="projetos/", blank=True, null=True)

    class Meta:
        db_table = "projetos"
        verbose_name = "Projeto"
        verbose_name_plural = "Projetos"

    def __str__(self):
        return self.titulo

class EtapaProjeto(models.Model):
    
    status = models.CharField(max_length=20, choices=STATUS, default="andamento")
    fase = models.CharField(max_length=20, choices=FASE)
    tecnologia = models.ForeignKey(Tecnologia, on_delete=models.CASCADE, related_name="etapas")
    descricao_complementar = models.TextField(max_length=500, blank=True, null=True)
    orientador = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name="etapas_orientadas")

    class Meta:
        db_table = "etapas_projeto"
        verbose_name = "Etapa do Projeto"
        verbose_name_plural = "Etapas do Projeto"

    def __str__(self):
        return self.fase
        
class Avaliacao(models.Model):

    nota = models.PositiveIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )  # máx 5. min 1
    comentario = models.TextField(max_length=255, blank=True, null=True)

    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE)
    projeto = models.ForeignKey(Projeto, on_delete=models.CASCADE)

    class Meta:
        db_table = "avaliacoes"
        verbose_name = "Avaliação"
        verbose_name_plural = "Avaliações"
        constraints = [
            models.UniqueConstraint(
                fields=["usuario", "projeto"], name="unique_avaliacao"
            )
        ]

    def __str__(self):
        return f"{self.usuario.email} avaliou {self.projeto.titulo} com {self.nota}"


# OrientandoProjeto
class Participacao(models.Model):

    tipo = models.CharField(max_length=20, choices=TIPOPARTICIPACAO, default="andamento")
    ativo = models.BooleanField()
    participante =  models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name="etapas_orientadas")

    class Meta:
        db_table = "participacoes"
        verbose_name = "Participação"
        verbose_name_plural = "Participações"

    def __str__(self):
        return f"{self.orientando.nome} participa de {self.projeto.titulo}"


class Midia(models.Model):

    projeto = models.ForeignKey(Projeto, on_delete=models.CASCADE)
    url = models.ImageField(upload_to="projetos/midia/")
    eh_principal = models.BooleanField(default=False)

    class Meta:
        db_table = 'midia'
        verbose_name = "Midia"
        verbose_name_plural = 'Midias'


class Documento(models.Model):

    projeto = models.ForeignKey(Projeto, on_delete=models.CASCADE)
    titulo = models.CharField(max_length=255)
    url = models.FileField(upload_to='projetos/docs/')

    class Meta:
        db_table = 'documento'
        verbose_name = "Documento"
        verbose_name_plural = 'Documentos'

    def __str__(self):
        return f"Documento: {self.titulo} - do projeto {self.projeto.titulo}"

class Contato(models.Model):
    email = models.EmailField()
    projeto = models.ForeignKey(Projeto, on_delete=models.CASCADE, related_name="contatos")
   
    class Meta:
        db_table = "contatos"
        verbose_name = "Contato"
        verbose_name_plural = "Contatos"
