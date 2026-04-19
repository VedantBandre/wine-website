from rest_framework import serializers
from .models import Order, OrderItem, DeliveryUpdate
from catalog.serializers import WineSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'wine', 'quantity', 'price_at_purchase']

class DeliveryUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = DeliveryUpdate
        fields = ['id', 'status_update', 'description_en', 'description_es', 'timestamp']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    delivery_updates = DeliveryUpdateSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'full_name', 'email', 'address', 'city', 
            'postal_code', 'country', 'total_amount', 'status', 
            'items', 'delivery_updates', 'created_at'
        ]
