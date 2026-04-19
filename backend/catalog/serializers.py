from rest_framework import serializers
from .models import Wine

class WineSerializer(serializers.ModelSerializer):
    imageUrl = serializers.SerializerMethodField()

    class Meta:
        model = Wine
        fields = ['id', 'name', 'variety_en', 'variety_es', 'description_en', 'description_es',
                  'price', 'category', 'region', 'stock', 'image', 'imageUrl', 'created_at']

    def get_imageUrl(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None
