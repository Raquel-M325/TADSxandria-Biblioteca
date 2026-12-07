from rest_framework import viewsets, status
from rest_framework.response import Response
from api.serializers import TecnologiaSerializer
from api.services import TecnologiaService

class TecnologiaViewSet(viewsets.ModelViewSet):
    serializer_class = TecnologiaSerializer

    def list(self, request):
        tecnologias = TecnologiaService.pesquisar_todos()
        serializer = self.get_serializer(tecnologias, many=True)
        return Response(serializer.data)

    def retrieve(self, request, pk):
        tecnologia = TecnologiaService.pesquisar_por_id(pk)
        serializer = self.get_serializer(tecnologia)
        return Response(serializer.data)

    def create(self, request):
        serializer = self.get_serializer(data=request.data)

        if serializer.is_valid():

            nome = serializer.validated_data.get('nome')
            icone = serializer.validated_data.get('icone')

            tecnologia = TecnologiaService.criar_tecnologia(nome, icone)
            retornoSerializer = self.get_serializer(tecnologia)
            return Response(retornoSerializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def update(self, request, pk=None, **kwargs):
        partial = kwargs.get('partial', False)

        serializer = self.get_serializer(data=request.data, partial=partial)

        if serializer.is_valid():
            nome_enviado = serializer.validated_data.get('nome')
            icone_enviado = serializer.validated_data.get('icone')

            if not nome_enviado:
                tecnologia_atual = TecnologiaService.pesquisar_por_id(pk)
                nome_enviado = tecnologia_atual.nome

            tecnologia = TecnologiaService.atualizar_tecnologia(pk, nome_enviado, icone_enviado)
            retornoSerializer = self.get_serializer(tecnologia)
            return Response(retornoSerializer.data)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def destroy(self, request, pk):
        TecnologiaService.deletar_tecnologia(pk)
        return Response(status=status.HTTP_204_NO_CONTENT)



