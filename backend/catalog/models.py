from django.db import models

class Wine(models.Model):
    CATEGORY_CHOICES = [
        ('Red', 'Red'),
        ('White', 'White'),
        ('Rosé', 'Rosé'),
    ]

    name = models.CharField(max_length=255)
    variety_en = models.CharField(max_length=255)
    variety_es = models.CharField(max_length=255)
    description_en = models.TextField()
    description_es = models.TextField()
    price = models.DecimalField(max_length=10, decimal_places=2, max_digits=10)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    region = models.CharField(max_length=255)
    stock = models.IntegerField(default=0)
    image = models.ImageField(upload_to='wines/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
