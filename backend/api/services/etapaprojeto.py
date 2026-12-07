from api.models import EtapaProjeto

class EtapaProjetoService:

    @staticmethod
    def criar(dados_etapaprojeto):
        etapaprojeto = EtapaProjeto.objects.create(
            projeto_id=dados_etapaprojeto["projeto"],
            orientador_id=dados_etapaprojeto["orientador"],
            fase=dados_etapaprojeto["fase"],
            status=dados_etapaprojeto["status"],
            descricao_complementar=dados_etapaprojeto.get(
                "descricao_complementar", ""
            ),
            data_finalizacao=dados_etapaprojeto.get("data_finalizacao"),
            data_publicacao=dados_etapaprojeto["data_publicacao"],
            repositorio=dados_etapaprojeto.get("repositorio"),
        )

        etapaprojeto.tecnologias.set(dados_etapaprojeto.get("tecnologias", []))
        etapaprojeto.plataformas.set(dados_etapaprojeto.get("plataformas", []))

        return etapaprojeto

    @staticmethod
    def listar():
        return EtapaProjeto.objects.all()

    @staticmethod
    def atualizar(etapaprojeto, dados):
        for chave, elemento in dados.items():
            setattr(etapaprojeto, chave, elemento)

        etapaprojeto.save()
        return etapaprojeto

    @staticmethod
    def deletar(etapaprojeto):
        etapaprojeto.delete()
