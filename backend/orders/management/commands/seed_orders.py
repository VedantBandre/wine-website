from django.core.management.base import BaseCommand
from orders.models import Order, OrderItem, DeliveryUpdate
from catalog.models import Wine

class Command(BaseCommand):
    help = 'Seeds a test order with delivery updates'

    def handle(self, *args, **options):
        # Ensure we have wines
        wines = Wine.objects.all()
        if not wines.exists():
            self.stdout.write(self.style.ERROR("Please seed wines first."))
            return

        # Create an order
        order = Order.objects.create(
            full_name="Test Customer",
            email="test@example.com",
            address="123 Volcanic Rd",
            city="Arrecife",
            postal_code="35500",
            country="Spain",
            total_amount=150.00,
            status="Shipped"
        )

        # Add items
        OrderItem.objects.create(
            order=order,
            wine=wines[0],
            quantity=2,
            price_at_purchase=wines[0].price
        )

        # Add updates
        updates = [
            {
                "status_update": "Order Received",
                "description_en": "We've received your order and are preparing it for shipment.",
                "description_es": "Hemos recibido su pedido y lo estamos preparando para el envío."
            },
            {
                "status_update": "Bottling & Quality Check",
                "description_en": "Your wines are being carefully inspected and packed.",
                "description_es": "Sus vinos están siendo cuidadosamente inspeccionados y empaquetados."
            },
            {
                "status_update": "Handed to Courier",
                "description_en": "Your order has left our winery and is on its way to you.",
                "description_es": "Su pedido ha salido de nuestra bodega y está en camino."
            }
        ]

        for update_data in updates:
            DeliveryUpdate.objects.create(
                order=order,
                **update_data
            )

        self.stdout.write(self.style.SUCCESS(f"Test order #{order.id} seeded successfully!"))
