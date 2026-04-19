import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    nav: {
      story: "Our Story",
      wines: "Wines",
      visit: "Visit Us",
      heritage: "Heritage",
      cart: "Cart"
    },
    home: {
      hero: {
        est: "Est. 1894 • Canary Islands",
        headline: "Volcanic Soul, Atlantic Heritage",
        subheadline: "Handcrafted wines born from the scorched earth of Lanzarote. A testament to resilience, flavor, and the untamed spirit of the ocean.",
        cta: "Explore Our Wines"
      },
      heritage: {
        headline: "Born from Fire and Sea",
        p1: "In the heart of the Atlantic, our vines thrive where others would wither. Each grape is cradled in a 'gueria'—a hand-dug pit of volcanic ash—protected by semi-circular stone walls against the relentless trade winds.",
        p2: "This unique viticulture creates a saline, mineral profile unlike any other in the world. Our family has tended these basalt slopes for four generations, preserving a heritage that is literally carved into the earth.",
        stat1: "Days of Sun",
        stat2: "Hand Harvested"
      },
      collection: {
        subtitle: "The Sommelier's Selection",
        headline: "Signature Vintages"
      }
    },
    wines: {
      headline: "Our Collection",
      subheadline: "Explore our carefully curated selection of volcanic wines, each telling a story of the Atlantic winds and the scorched earth of the Canary Islands.",
      category: "Category",
      sortBy: "Sort By",
      categories: {
        all: "All",
        red: "Red",
        white: "White",
        rose: "Rosé"
      },
      sortOptions: {
        featured: "Featured",
        newest: "Newest",
        lowHigh: "Price: Low to High",
        highLow: "Price: High to Low"
      },
      noResults: "No wines found matching your criteria."
    },
    common: {
      addToCart: "Add to Cart",
      switchLang: "ES"
    },
    cart: {
      title: "My Cart",
      subtitle: "Review your selection from our volcanic Atlantic vineyards. Your curation reflects the heritage of the Canary Islands.",
      emptyTitle: "Your cellar is empty",
      emptyDesc: "Explore our unique collection of volcanic wines and start building your selection.",
      vintage: "Vintage",
      quantity: "Quantity",
      subtotal: "Subtotal",
      shipping: "Shipping",
      free: "FREE",
      tax: "Tax estimate",
      total: "Total",
      vatIncluded: "VAT included",
      checkout: "Proceed to Checkout",
      secure: "Secure Transaction via Atlantic Pay",
      personalTouch: "The Personal Touch",
      personalDesc: "As a family estate, we believe wine is a conversation. Add a handwritten note on Heritage parchment paper for your recipient.",
      placeholder: "Write your message here (Max 250 characters)..."
    },
    product: {
      reviews: "Reviews",
      available: "Available to Ship",
      subscribe: "Subscribe & Save",
      subscribeDesc: "Deliver every 2 months",
      save: "Save 15%",
      freeShipping: "Free Shipping on 6+ Bottles"
    },
    account: {
      title: "My Account",
      subtitle: "Manage your profile and view your orders.",
      signIn: "Please Sign In",
      signInDesc: "Sign in to view your account and order history.",
      signInButton: "Sign In",
      profileInfo: "Profile Information",
      username: "Username",
      email: "Email",
      firstName: "First Name",
      lastName: "Last Name",
      viewOrders: "View My Orders",
      signOut: "Sign Out",
      orderHistory: "Order History",
      noOrders: "No orders yet.",
      startShopping: "Start Shopping",
      trackOrder: "Track Order"
    }
  },
  es: {
    nav: {
      story: "Nuestra Historia",
      wines: "Vinos",
      visit: "Visítanos",
      heritage: "Patrimonio",
      cart: "Carrito"
    },
    home: {
      hero: {
        est: "Est. 1894 • Islas Canarias",
        headline: "Alma Volcánica, Legado Atlántico",
        subheadline: "Vinos artesanales nacidos de la tierra quemada de Lanzarote. Un testimonio de resiliencia, sabor y el espíritu indómito del océano.",
        cta: "Explora Nuestros Vinos"
      },
      heritage: {
        headline: "Nacido del Fuego y el Mar",
        p1: "En el corazón del Atlántico, nuestras vides prosperan donde otras se marchitarían. Cada uva es acunada en una 'geria' —un hoyo excavado a mano en ceniza volcánica— protegida por muros de piedra semicirculares contra los implacables vientos alisios.",
        p2: "Esta viticultura única crea un perfil salino y mineral como ningún otro en el mundo. Nuestra familia ha cuidado estas laderas de basalto durante cuatro generaciones, preservando un legado que está literalmente tallado en la tierra.",
        stat1: "Días de Sol",
        stat2: "Cosechado a Mano"
      },
      collection: {
        subtitle: "La Selección del Sommelier",
        headline: "Añadas Emblemáticas"
      }
    },
    wines: {
      headline: "Nuestra Colección",
      subheadline: "Explore nuestra selección cuidadosamente curada de vinos volcánicos, cada uno contando una historia de los vientos atlánticos y la tierra quemada de las Islas Canarias.",
      category: "Categoría",
      sortBy: "Ordenar Por",
      categories: {
        all: "Todos",
        red: "Tinto",
        white: "Blanco",
        rose: "Rosado"
      },
      sortOptions: {
        featured: "Destacados",
        newest: "Más Recientes",
        lowHigh: "Precio: Menor a Mayor",
        highLow: "Precio: Mayor a Menor"
      },
      noResults: "No se encontraron vinos que coincidan con sus criterios."
    },
    common: {
      addToCart: "Añadir al Carrito",
      switchLang: "EN"
    },
    cart: {
      title: "Mi Carrito",
      subtitle: "Revise su selección de nuestros viñedos volcánicos del Atlántico. Su elección refleja el patrimonio de las Islas Canarias.",
      emptyTitle: "Tu bodega está vacía",
      emptyDesc: "Explora nuestra colección única de vinos volcánicos y comienza a construir tu selección.",
      vintage: "Añada",
      quantity: "Cantidad",
      subtotal: "Subtotal",
      shipping: "Envío",
      free: "GRATIS",
      tax: "Impuestos estimados",
      total: "Total",
      vatIncluded: "IVA incluido",
      checkout: "Proceder al Pago",
      secure: "Transacción Segura vía Atlantic Pay",
      personalTouch: "El Toque Personal",
      personalDesc: "Como bodega familiar, creemos que el vino es una conversación. Añada una nota escrita a mano en papel pergamino Heritage para su destinatario.",
      placeholder: "Escriba su mensaje aquí (Máx. 250 caracteres)..."
    },
    product: {
      reviews: "Reseñas",
      available: "Disponible para Envío",
      subscribe: "Suscríbete y Ahorra",
      subscribeDesc: "Entrega cada 2 meses",
      save: "Ahorra 15%",
      freeShipping: "Envío Gratis en 6+ Botellas"
    },
    account: {
      title: "Mi Cuenta",
      subtitle: "Gestiona tu perfil y consulta tus pedidos.",
      signIn: "Inicia Sesión",
      signInDesc: "Inicia sesión para ver tu cuenta y el historial de pedidos.",
      signInButton: "Iniciar Sesión",
      profileInfo: "Información del Perfil",
      username: "Nombre de Usuario",
      email: "Correo Electrónico",
      firstName: "Nombre",
      lastName: "Apellido",
      viewOrders: "Ver Mis Pedidos",
      signOut: "Cerrar Sesión",
      orderHistory: "Historial de Pedidos",
      noOrders: "Aún no hay pedidos.",
      startShopping: "Empezar a Comprar",
      trackOrder: "Seguir Pedido"
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'es' : 'en');
  };

  const t = (path) => {
    const keys = path.split('.');
    let result = translations[language];
    for (const key of keys) {
      if (result[key] === undefined) return path;
      result = result[key];
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
