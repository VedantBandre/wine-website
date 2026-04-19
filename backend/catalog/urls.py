from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import WineViewSet, CheckStockView

router = DefaultRouter()
router.register(r'wines', WineViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('check-stock/', CheckStockView.as_view(), name='check-stock'),
]
