from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import OrderViewSet, DeliveryUpdateViewSet, CreatePaymentIntentView, StripeConfigView

router = DefaultRouter()
router.register(r'orders', OrderViewSet)
router.register(r'delivery-updates', DeliveryUpdateViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('create-payment-intent/', CreatePaymentIntentView.as_view(), name='create-payment-intent'),
    path('stripe-config/', StripeConfigView.as_view(), name='stripe-config'),
]
