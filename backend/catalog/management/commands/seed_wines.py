from django.core.management.base import BaseCommand
from catalog.models import Wine

class Command(BaseCommand):
    help = 'Seeds the database with initial wine data'

    def handle(self, *args, **kwargs):
        wines_data = [
            {
                "name": "Atlantic Mist 2022",
                "variety_en": "White Malvasía",
                "variety_es": "Malvasía Volcánica Blanca",
                "description_en": "Crisp salinity with notes of green apple, sea spray, and a distinct smoky volcanic finish.",
                "description_es": "Salinidad crujiente con notas de manzana verde, brisa marina y un distintivo final ahumado volcánico.",
                "price": 42.00,
                "category": "White",
                "region": "Lanzarote",
                "stock": 50
            },
            {
                "name": "Basalt Reserve 2021",
                "variety_en": "Listán Negro",
                "variety_es": "Listán Negro",
                "description_en": "Deep, earthy red with black cherry undertones and a powerful mineral backbone from the basalt soil.",
                "description_es": "Tinto profundo y terroso con matices de cereza negra y una potente base mineral del suelo de basalto.",
                "price": 58.00,
                "category": "Red",
                "region": "Lanzarote",
                "stock": 35
            },
            {
                "name": "Lava Rose 2023",
                "variety_en": "Rosado de Volcán",
                "variety_es": "Rosado de Volcán",
                "description_en": "A vibrant, salmon-hued rosé with wild strawberry aromas and a surprising Atlantic freshness.",
                "description_es": "Un rosado vibrante de tono salmón con aromas de fresa silvestre y una sorprendente frescura atlántica.",
                "price": 38.00,
                "category": "Rosé",
                "region": "La Palma",
                "stock": 40
            },
            {
                "name": "Oceanic Red 2020",
                "variety_en": "Negramoll",
                "variety_es": "Negramoll",
                "description_en": "Light-bodied but complex red, with elegant tannins and a distinct saline edge from ocean spray.",
                "description_es": "Tinto de cuerpo ligero pero complejo, con taninos elegantes y un toque salino distintivo de la brisa marina.",
                "price": 49.00,
                "category": "Red",
                "region": "Tenerife",
                "stock": 25
            },
            {
                "name": "Lunar White 2022",
                "variety_en": "Diego Seco",
                "variety_es": "Diego Seco",
                "description_en": "Extremely dry white wine with high acidity and intense citrus notes, harvested under full moon.",
                "description_es": "Vino blanco extremadamente seco con alta acidez e intensas notas cítricas, cosechado bajo la luna llena.",
                "price": 45.00,
                "category": "White",
                "region": "Lanzarote",
                "stock": 60
            },
            {
                "name": "Magma Reserve 2019",
                "variety_en": "Tintilla",
                "variety_es": "Tintilla",
                "description_en": "Full-bodied red aged in French oak, with powerful notes of dark chocolate and roasted coffee.",
                "description_es": "Tinto de gran cuerpo envejecido en roble francés, con potentes notas de chocolate negro y café tostado.",
                "price": 72.00,
                "category": "Red",
                "region": "Gran Canaria",
                "stock": 15
            }
        ]

        for data in wines_data:
            wine, created = Wine.objects.get_or_create(
                name=data['name'],
                defaults=data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'Successfully created wine "{wine.name}"'))
            else:
                self.stdout.write(self.style.WARNING(f'Wine "{wine.name}" already exists'))
