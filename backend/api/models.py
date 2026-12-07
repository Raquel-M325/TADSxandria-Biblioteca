from django.db import models
from django.contrib.auth.models import AbstractUser
from .manager import UserManager
from django.contrib.auth.hashers import identify_hasher
from django.core.validators import MinValueValidator, MaxValueValidator

# Adicione aqui ENUM dos diagramas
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

PERFIL = [
    ("comum", "Comum"),
    ("orientador", "Orientador"),
    ("administrador", "Administrador"),
]

TIPO_PARTICIPACAO = [
    ("orientando", "Orientando"),
    ("coorientador", "Coorientador"),
]

ACAO_LOG = [
    ("criacao", "Criação"),
    ("atualizacao", "Atualização"),
    ("remocao", "Remoção"),
]


# Adicione suas models aqui

class Usuario(AbstractUser):
    """
    Modelo customizado de usuário.
    Estende o AbstractUser do Django para adicionar campos específicos do ReTecer.
    """

    # Campos adicionais podem ser adicionados conforme necessidade
    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    nome = models.CharField(max_length=255, blank=True)
    email = models.EmailField(unique=True)
    # senha, gerenciado pelo Django
    matricula = models.CharField(max_length=14, blank=True, null=True, unique=True)
    login = models.CharField(max_length=255, blank=True, null=True)
    perfil = models.CharField(max_length=20, choices=PERFIL, default="comum")
    pendente_aprovacao_orientador = models.BooleanField(default=False)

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

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    nome = models.CharField(max_length=255)
    icone = models.ImageField(upload_to="tecnologias/")

    class Meta:
        db_table = "tecnologias"
        verbose_name = "Tecnologia"
        verbose_name_plural = "Tecnologias"

    def __str__(self):
        return self.nome


class Plataforma(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    nome = models.CharField(max_length=255)
    icone = models.ImageField(upload_to="plataformas/")

    class Meta:
        db_table = "plataformas"
        verbose_name = "Plataforma"
        verbose_name_plural = "Plataformas"

    def __str__(self):
        return self.nome


class Categoria(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    nome = models.CharField(max_length=255)

    class Meta:
        db_table = "categorias"
        verbose_name = "Categoria"
        verbose_name_plural = "Categorias"

    def __str__(self):
        return self.nome


class Documento(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    etapa = models.ForeignKey("EtapaProjeto", on_delete=models.CASCADE, related_name="documentos")
    titulo = models.CharField(max_length=255)
    url = models.FileField(upload_to='projetos/docs/')

    class Meta:
        db_table = 'documento'
        verbose_name = "Documento"
        verbose_name_plural = 'Documentos'

    def __str__(self):
        return self.titulo


class Midia(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    etapa = models.ForeignKey("EtapaProjeto", on_delete=models.CASCADE, related_name="midias")
    url = models.FileField(upload_to="projetos/midias/")
    principal = models.BooleanField(default=False)

    class Meta:
        db_table = "midias"
        verbose_name = "Midia"
        verbose_name_plural = "Midias"

    def __str__(self):
        return self.url.path


class Projeto(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    avaliacao_geral = models.FloatField(default=0.0, blank=True, null=True)
    descricao = models.TextField(max_length=500)
    titulo = models.CharField(max_length=255, unique=True)
    data_criacao = models.DateTimeField(auto_now_add=True)
    resumo = models.TextField(max_length=2000)
    logotipo = models.ImageField(upload_to="projetos/logotipos/", blank=True, null=True)
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name="projetos")

    categoria_principal = models.ForeignKey(
        Categoria, on_delete=models.CASCADE, related_name="projetos_principais"
    )
    categorias_secundarias = models.ManyToManyField(
        Categoria,
        related_name="projetos_secundarios",
        blank=True,
    )

    favoritos = models.ManyToManyField(
        Usuario,
        related_name="favoritos",
        blank=True,
    )


    class Meta:
        db_table = "projetos"
        verbose_name = "Projeto"
        verbose_name_plural = "Projetos"

    def __str__(self):
        return self.titulo

    @property
    def etapa_atual(self):
        etapas = list(self.etapas.all())
        
        etapas_andamento = [e for e in etapas if e.status == "andamento"]
        if etapas_andamento:
            etapas_andamento.sort(key=lambda e: e.data_publicacao, reverse=True)
            return etapas_andamento[0]
            
        etapas_finalizadas = [e for e in etapas if e.status == "finalizado"]
        if etapas_finalizadas:
            etapas_finalizadas.sort(
                key=lambda e: e.data_finalizacao if e.data_finalizacao else e.data_publicacao, 
                reverse=True
            )
            return etapas_finalizadas[0]
            
        return None

    @property
    def equipe_projeto(self):
        """
        Retorna uma lista de dicionários com todos os colaboradores do projeto,
        seus nomes e um booleano indicando se estão ativos na etapa atual.
        """
        colaboradores = {}
        etapa_atual = self.etapa_atual

        for etapa in self.etapas.all():
            is_atual = (etapa_atual is not None and etapa.id == etapa_atual.id)
            
            for participacao in etapa.participacoes.all():
                if participacao.usuario:
                    uid = participacao.usuario.id
                    if uid not in colaboradores:
                        colaboradores[uid] = {
                            "id": uid,
                            "nome": participacao.usuario.nome or participacao.usuario.email,
                            "na_etapa_atual": False
                        }
                    if is_atual and participacao.ativo:
                        colaboradores[uid]["na_etapa_atual"] = True
                        
        return list(colaboradores.values())

    
class EtapaProjeto(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    projeto = models.ForeignKey(Projeto, on_delete=models.CASCADE, related_name="etapas")
    orientador = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name="etapas_orientadas")

    tecnologias = models.ManyToManyField(Tecnologia, related_name="etapas")
    plataformas = models.ManyToManyField(Plataforma, related_name="projetos")

    fase = models.CharField(max_length=20, choices=FASE)
    status = models.CharField(max_length=20, choices=STATUS, default="andamento")
    descricao_complementar = models.TextField(max_length=500, blank=True, null=True)
    data_publicacao = models.DateTimeField()
    data_finalizacao = models.DateTimeField(blank=True, null=True)
    repositorio = models.URLField(blank=True, null=True)

    class Meta:
        db_table = "etapas_projeto"
        verbose_name = "Etapa do Projeto"
        verbose_name_plural = "Etapas do Projeto"

    def __str__(self):
        return f"Projeto {self.projeto.titulo} - Etapa: {self.fase}"


class Avaliacao(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE)
    projeto = models.ForeignKey(Projeto, on_delete=models.CASCADE)

    nota = models.PositiveIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )  # máx 5. min 1
    comentario = models.TextField(max_length=255, blank=True, null=True)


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

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    etapa_projeto = models.ForeignKey(EtapaProjeto, on_delete=models.CASCADE, related_name="participacoes")
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name="etapas_participadas")

    ativo = models.BooleanField()
    tipo = models.CharField(max_length=20, choices=TIPO_PARTICIPACAO, default="orientando")

    class Meta:
        db_table = "participacoes"
        verbose_name = "Participação"
        verbose_name_plural = "Participações"
        unique_together = ('etapa_projeto', 'usuario')

    def __str__(self):
        return f"{self.usuario.nome} participa de {self.etapa_projeto.projeto.titulo}"


class LogAtividade(models.Model):

    id = models.BigAutoField(auto_created=True, primary_key=True, serialize=False, unique=True)
    acao = models.CharField(max_length=20, choices=ACAO_LOG, db_index=True)
    entidade = models.CharField(max_length=50, db_index=True)
    objeto_id = models.BigIntegerField()
    usuario = models.CharField(max_length=255, blank=True, null=True)
    detalhes = models.TextField(blank=True, default="")
    dados_anteriores = models.JSONField(blank=True, null=True)
    dados_novos = models.JSONField(blank=True, null=True)
    criado_em = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        db_table = "logs_atividade"
        verbose_name = "Log de Atividade"
        verbose_name_plural = "Logs de Atividade"
        ordering = ["-criado_em", "-id"]

    def __str__(self):
        return f"[{self.get_acao_display()}] {self.entidade} #{self.objeto_id}"
