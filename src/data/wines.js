import whiteMalvasia from '../assets/wines/white-malvasia.jpg';
import listanNegro from '../assets/wines/listan-negro.jpg';
import lavaRose from '../assets/wines/lava-rose.jpg';
import oceanicRed from '../assets/wines/oceanic-red.jpg';
import lunarWhite from '../assets/wines/lunar-white.jpg';
import magmaReserve from '../assets/wines/magma-reserve.jpg';

export const wines = [
  {
    id: 1,
    variety: {
      en: "White Malvasía",
      es: "Malvasía Volcánica Blanca"
    },
    name: "Atlantic Mist 2022",
    description: {
      en: "Crisp salinity with notes of green apple, sea spray, and a distinct smoky volcanic finish.",
      es: "Salinidad crujiente con notas de manzana verde, brisa marina y un distintivo final ahumado volcánico."
    },
    price: 42.00,
    category: "White",
    region: "Lanzarote",
    imageUrl: whiteMalvasia
  },
  {
    id: 2,
    variety: {
      en: "Listán Negro",
      es: "Listán Negro"
    },
    name: "Basalt Reserve 2021",
    description: {
      en: "Deep, earthy red with black cherry undertones and a powerful mineral backbone from the basalt soil.",
      es: "Tinto profundo y terroso con matices de cereza negra y una potente base mineral del suelo de basalto."
    },
    price: 58.00,
    category: "Red",
    region: "Lanzarote",
    imageUrl: listanNegro
  },
  {
    id: 3,
    variety: {
      en: "Rosado de Volcán",
      es: "Rosado de Volcán"
    },
    name: "Lava Rose 2023",
    description: {
      en: "A vibrant, salmon-hued rosé with wild strawberry aromas and a surprising Atlantic freshness.",
      es: "Un rosado vibrante de tono salmón con aromas de fresa silvestre y una sorprendente frescura atlántica."
    },
    price: 38.00,
    category: "Rosé",
    region: "La Palma",
    imageUrl: lavaRose
  },
  {
    id: 4,
    variety: {
      en: "Negramoll",
      es: "Negramoll"
    },
    name: "Oceanic Red 2020",
    description: {
      en: "Light-bodied but complex red, with elegant tannins and a distinct saline edge from ocean spray.",
      es: "Tinto de cuerpo ligero pero complejo, con taninos elegantes y un toque salino distintivo de la brisa marina."
    },
    price: 49.00,
    category: "Red",
    region: "Tenerife",
    imageUrl: oceanicRed
  },
  {
    id: 5,
    variety: {
      en: "Diego Seco",
      es: "Diego Seco"
    },
    name: "Lunar White 2022",
    description: {
      en: "Extremely dry white wine with high acidity and intense citrus notes, harvested under full moon.",
      es: "Vino blanco extremadamente seco con alta acidez e intensas notas cítricas, cosechado bajo la luna llena."
    },
    price: 45.00,
    category: "White",
    region: "Lanzarote",
    imageUrl: lunarWhite
  },
  {
    id: 6,
    variety: {
      en: "Tintilla",
      es: "Tintilla"
    },
    name: "Magma Reserve 2019",
    description: {
      en: "Full-bodied red aged in French oak, with powerful notes of dark chocolate and roasted coffee.",
      es: "Tinto de gran cuerpo envejecido en roble francés, con potentes notas de chocolate negro y café tostado."
    },
    price: 72.00,
    category: "Red",
    region: "Gran Canaria",
    imageUrl: magmaReserve
  }
];
