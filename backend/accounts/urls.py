from django.urls import path
from .views import RegisterView, LoginView, UserView, LogoutView, PasswordChangeView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('user/', UserView.as_view(), name='user'),
    path('password-change/', PasswordChangeView.as_view(), name='password-change'),
]
