from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Wine
from .serializers import WineSerializer


class WineViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Wine.objects.all()
    serializer_class = WineSerializer

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context


class CheckStockView(APIView):
    """Check stock availability for multiple wines at once."""

    def post(self, request):
        items = request.data.get('items', [])

        if not items:
            return Response({'error': 'No items provided'}, status=status.HTTP_400_BAD_REQUEST)

        stock_info = []
        all_available = True

        for item in items:
            wine_id = item.get('wine_id')
            quantity = item.get('quantity', 1)

            try:
                wine = Wine.objects.get(id=wine_id)
                available = wine.stock >= quantity
                if not available:
                    all_available = False

                stock_info.append({
                    'wine_id': wine_id,
                    'name': wine.name,
                    'requested': quantity,
                    'available': wine.stock,
                    'sufficient': available
                })
            except Wine.DoesNotExist:
                all_available = False
                stock_info.append({
                    'wine_id': wine_id,
                    'name': None,
                    'requested': quantity,
                    'available': 0,
                    'sufficient': False,
                    'error': 'Wine not found'
                })

        return Response({
            'all_available': all_available,
            'items': stock_info
        })
