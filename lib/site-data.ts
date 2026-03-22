export type ServiceItem = {
  name: string;
  slug: string;
  description: string;
  duration: string;
  price: number;
  accent: string;
};

export type SalonLocation = {
  name: string;
  address: string;
  area: string;
  phone: string;
  hours: string;
  access: string;
  mapQuery: string;
};

export const brand = {
  name: "Maison Noir Barber",
  tagline: "La précision du geste, le calme d’un lieu à part.",
  phone: "+33 1 84 80 19 19",
  address: "19 rue des Archives, Paris 3e",
};

export const services: ServiceItem[] = [
  {
    name: "Coupe classique",
    slug: "coupe-classique",
    description: "Une coupe nette et élégante, travaillée pour durer au quotidien.",
    duration: "45 min",
    price: 32,
    accent: "Signature",
  },
  {
    name: "Dégradé",
    slug: "degrade",
    description: "Fondu précis, lignes propres et finition haute définition.",
    duration: "50 min",
    price: 38,
    accent: "Le plus demandé",
  },
  {
    name: "Barbe",
    slug: "barbe",
    description: "Taille structurée, contours soignés et serviette chaude.",
    duration: "30 min",
    price: 24,
    accent: "Rituel court",
  },
  {
    name: "Coupe + barbe",
    slug: "coupe-barbe",
    description: "L’équilibre complet pour une silhouette impeccable.",
    duration: "75 min",
    price: 54,
    accent: "Expérience complète",
  },
  {
    name: "Soin premium",
    slug: "soin-premium",
    description: "Rituel complet avec massage, soin cuir chevelu et finitions expertes.",
    duration: "90 min",
    price: 78,
    accent: "Maison Noir",
  },
  {
    name: "Contours / rafraîchissement",
    slug: "contours",
    description: "Entretien rapide entre deux rendez-vous, propre et précis.",
    duration: "20 min",
    price: 18,
    accent: "Express",
  },
];

export const reasons = [
  {
    title: "Exécution irréprochable",
    description:
      "Chaque rendez-vous suit un protocole précis, avec attention portée au visage, au volume et au détail.",
  },
  {
    title: "Cadre calme et premium",
    description:
      "Un salon pensé comme un refuge urbain, avec matériaux nobles, lumière maîtrisée et service attentif.",
  },
  {
    title: "Réservation sans friction",
    description:
      "Choisissez votre prestation, votre date et votre créneau en quelques instants, sur mobile comme sur desktop.",
  },
  {
    title: "Relation de confiance",
    description:
      "Conseil discret, ponctualité et mémoire client pour assurer une expérience constante à chaque passage.",
  },
];

export const testimonials = [
  {
    name: "Yanis M.",
    role: "Consultant",
    quote:
      "Le niveau de finition est rare. L’accueil est sobre, la coupe précise, l’expérience vraiment haut de gamme.",
  },
  {
    name: "Thomas R.",
    role: "Directeur artistique",
    quote:
      "Enfin un barber où tout paraît pensé. Ambiance, gestuelle, ponctualité: rien ne sonne générique.",
  },
  {
    name: "Mehdi A.",
    role: "Entrepreneur",
    quote:
      "J’y vais avant chaque semaine chargée. Le service est constant et la réservation se fait sans effort.",
  },
];

export const salonLocations: SalonLocation[] = [
  {
    name: "Maison Noir Archives",
    address: "19 rue des Archives, Paris 3e",
    area: "Le Marais",
    phone: "+33 1 84 80 19 19",
    hours: "Lun-Sam • 09:00-19:30",
    access: "Metro Hotel de Ville ou Rambuteau, parking Beaubourg a 4 min.",
    mapQuery: "19 rue des Archives Paris 3",
  },
  {
    name: "Maison Noir Victor Hugo",
    address: "8 avenue Raymond Poincare, Paris 16e",
    area: "Victor Hugo",
    phone: "+33 1 84 80 19 27",
    hours: "Mar-Sam • 10:00-20:00",
    access: "Metro Victor Hugo, station taxi avenue Foch, parking Kleber a 5 min.",
    mapQuery: "8 avenue Raymond Poincare Paris 16",
  },
  {
    name: "Maison Noir Batignolles",
    address: "41 rue Legendre, Paris 17e",
    area: "Batignolles",
    phone: "+33 1 84 80 19 35",
    hours: "Lun-Dim • 10:00-21:00",
    access: "Metro Rome ou Pont Cardinet, station Velib et parking a 3 min.",
    mapQuery: "41 rue Legendre Paris 17",
  },
];

export const timeSlots = [
  "09:00",
  "09:45",
  "10:30",
  "11:15",
  "12:00",
  "14:00",
  "14:45",
  "15:30",
  "16:15",
  "17:00",
  "17:45",
  "18:30",
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getServiceDurationMinutes(slug: string) {
  const service = getServiceBySlug(slug);

  if (!service) {
    return 0;
  }

  const match = service.duration.match(/\d+/);
  return match ? Number(match[0]) : 0;
}
