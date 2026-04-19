from django.contrib import admin
from .models import Order, OrderItem, DeliveryUpdate

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0

class DeliveryUpdateInline(admin.TabularInline):
    model = DeliveryUpdate
    extra = 1

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'full_name', 'total_amount', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('full_name', 'email', 'stripe_payment_intent_id')
    inlines = [OrderItemInline, DeliveryUpdateInline]
