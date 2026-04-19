from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .models import Order, OrderItem, DeliveryUpdate
from .serializers import OrderSerializer, DeliveryUpdateSerializer
from catalog.models import Wine
import stripe
from django.conf import settings


class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer

    def get_queryset(self):
        queryset = Order.objects.all()
        # If user is authenticated and 'my' param is passed, filter by user
        if self.request.user.is_authenticated:
            my_orders = self.request.query_params.get('my', None)
            if my_orders:
                queryset = queryset.filter(user=self.request.user)
        return queryset

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        items_data = data.pop('items', [])

        # Associate with user if authenticated
        if request.user.is_authenticated:
            data['user'] = request.user.id

        # Create the order
        order = Order.objects.create(**data)

        # Create order items
        for item_data in items_data:
            wine = Wine.objects.get(id=item_data['wine'])
            OrderItem.objects.create(
                order=order,
                wine=wine,
                quantity=item_data['quantity'],
                price_at_purchase=wine.price
            )
            # Update stock
            wine.stock -= item_data['quantity']
            wine.save()

        serializer = self.get_serializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class DeliveryUpdateViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = DeliveryUpdate.objects.all()
    serializer_class = DeliveryUpdateSerializer

    def get_queryset(self):
        order_id = self.request.query_params.get('order_id')
        if order_id:
            return self.queryset.filter(order_id=order_id)
        return self.queryset


class CreatePaymentIntentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            amount = request.data.get('amount')  # Amount in cents
            currency = request.data.get('currency', 'eur')
            order_id = request.data.get('order_id')

            if not amount:
                return Response({'error': 'Amount is required'}, status=status.HTTP_400_BAD_REQUEST)

            # Create a PaymentIntent with the order amount and currency
            intent = stripe.PaymentIntent.create(
                amount=amount,
                currency=currency,
                automatic_payment_methods={'enabled': True},
                metadata={'order_id': order_id} if order_id else {}
            )

            return Response({
                'client_secret': intent.client_secret,
                'payment_intent_id': intent.id
            })
        except stripe.error.StripeError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class StripeConfigView(APIView):
    """Get Stripe publishable key for frontend initialization."""
    permission_classes = []

    def get(self, request):
        return Response({
            'publishable_key': settings.STRIPE_PUBLISHABLE_KEY,
            'live_mode': settings.STRIPE_LIVE_MODE
        })
