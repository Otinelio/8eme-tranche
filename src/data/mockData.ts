export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
}

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  whatsapp: string;
  address: string;
  hours: string;
  instagram: string;
  facebook: string;
}

export interface RestaurantData {
  restaurant: RestaurantInfo;
  categories: Category[];
  menu: MenuItem[];
}

export const DEFAULT_DATA: RestaurantData = {
  restaurant: {
    name: "La 8ème Tranche",
    tagline: "La Table des Saveurs · Lomé, Togo",
    whatsapp: "+22890000000", // À changer par l'admin ou dans l'admin panel
    address: "Rue Kéidzyi, voie menant de l'entrée principale de Lomé II au grand marché de Hedzranawoé, Lomé, Togo",
    hours: "Mardi - Dimanche : 12h00 - 15h00 | 18h00 - 23h30 (Fermé le Lundi)",
    instagram: "la8emetranche",
    facebook: "facebook.com/p/Restaurant-La-8e-Tranche-61564463990692"
  },
  categories: [
    { id: "cat_1", name: "Spécialités togolaises", order: 1 },
    { id: "cat_2", name: "Cuisine ivoirienne", order: 2 },
    { id: "cat_3", name: "Cuisine européenne", order: 3 },
    { id: "cat_4", name: "Grillades", order: 4 },
    { id: "cat_5", name: "Desserts", order: 5 },
    { id: "cat_6", name: "Boissons", order: 6 },
    { id: "cat_7", name: "Cave & Vins", order: 7 },
    { id: "cat_8", name: "Cocktails", order: 8 }
  ],
  menu: [
    {
      id: "item_1",
      name: "Riz au gras togolais",
      description: "Riz parfumé cuit dans un bouillon de tomates et d'épices locales, servi avec du poulet doré ou du boeuf.",
      price: 2500,
      category: "cat_1",
      image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_2",
      name: "Pinon sauce gombo",
      description: "Semoule de manioc cuite dans un jus de viande assaisonné, accompagnée d'une sauce gombo onctueuse et crabe ou viande.",
      price: 2000,
      category: "cat_1",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_3",
      name: "Attiéké poisson braisé",
      description: "Couscous de manioc ivoirien traditionnel cuit à la vapeur, accompagné d'un poisson capitaine braisé croustillant, piment doux, oignons et tomates.",
      price: 3000,
      category: "cat_2",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_4",
      name: "Aloco poulet",
      description: "Bananes plantains frites dorées et moelleuses, accompagnées d'un poulet braisé savoureusement mariné aux épices d'Afrique de l'Ouest.",
      price: 2500,
      category: "cat_2",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_5",
      name: "Entrecôte sauce au poivre",
      description: "Une pièce tendre de boeuf grillée selon votre convenance, surmontée d'une sauce crémeuse au poivre noir de Madagascar, servie avec frites maison.",
      price: 6500,
      category: "cat_3",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_6",
      name: "Filet de capitaine grillé",
      description: "Pavé de poisson capitaine frais, grillé à la perfection avec un filet de citron vert, servi avec une poêlée de légumes de saison.",
      price: 5500,
      category: "cat_4",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_7",
      name: "Plancha mixte",
      description: "Un assortiment généreux de brochettes de boeuf, ailes de poulet épicées et crevettes sautées, cuites à la plancha avec sauces d'accompagnement.",
      price: 8000,
      category: "cat_4",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_8",
      name: "Fondant chocolat",
      description: "Biscuit au chocolat noir coulant à cœur, servi tiède avec une boule de glace vanille bourbon premium.",
      price: 2000,
      category: "cat_5",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_9",
      name: "Jus de gingembre maison",
      description: "Extraction artisanale de gingembre frais relevée d'un soupçon d'ananas mûr et de menthe fraîche, servie bien glacée.",
      price: 1000,
      category: "cat_6",
      image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_10",
      name: "Vin rouge sélection maison",
      description: "Un verre équilibré de vin rouge aux arômes fruités et boisés, parfait pour accompagner vos grillades.",
      price: 3500,
      category: "cat_7",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      available: true
    },
    {
      id: "item_11",
      name: "Cocktail maison signature",
      description: "Une création fraîche et équilibrée à base de rhum blanc, hibiscus infusé (bissap), citron vert et sirop de gingembre.",
      price: 4000,
      category: "cat_8",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
      available: true
    }
  ]
};

export const getRestaurantData = (): RestaurantData => {
  const stored = localStorage.getItem("restaurantData");
  if (!stored) {
    localStorage.setItem("restaurantData", JSON.stringify(DEFAULT_DATA));
    return DEFAULT_DATA;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_DATA;
  }
};

export const saveRestaurantData = (data: RestaurantData) => {
  localStorage.setItem("restaurantData", JSON.stringify(data));
};

export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  tableNumber: string;
  items: OrderItem[];
  note: string;
  total: number;
  status: "pending" | "preparing" | "ready" | "served";
  timestamp: number;
  statusUpdatedAt: number;
}

export const getOrders = (): Order[] => {
  const stored = localStorage.getItem("legrm_orders");
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (e) {
    return [];
  }
};

export const saveOrders = (orders: Order[]) => {
  localStorage.setItem("legrm_orders", JSON.stringify(orders));
  // Dispatch custom storage event so other tabs of the same browser get instant updates
  window.dispatchEvent(new Event("storage"));
};
