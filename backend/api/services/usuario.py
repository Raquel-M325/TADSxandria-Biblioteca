from api.models import Usuario


class UsuarioService:

    @staticmethod
    def listar():
        return Usuario.objects.all().order_by("id")

    @staticmethod
    def criar(dados):
        dados = dados.copy()
        senha = dados.pop("senha")

        usuario = Usuario(**dados)
        usuario.set_password(senha)
        usuario.save()

        return usuario

    @staticmethod
    def atualizar(usuario, dados):
        for chave, elemento in dados.items():
            setattr(usuario, chave, elemento)
        usuario.save()
        return usuario

    @staticmethod
    def excluir(usuario):
        usuario.delete()