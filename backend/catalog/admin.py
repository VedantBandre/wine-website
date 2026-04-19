from django.contrib import admin
from .models import Wine

@admin.register(Wine)
class WineAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price', 'stock')
    list_filter = ('category', 'region')
    search_fields = ('name', 'variety_en', 'variety_es')
