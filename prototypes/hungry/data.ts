// Fictional restaurants of the Hungry prototype (invented content, to be validated by the Design System Lead).
import chezMarcelPhoto from "./images/chez-marcel.jpg";

export interface MenuGroup {
  title: string;
  dishes: { name: string; price: string }[];
}

export interface MetroLine {
  number: string;
  /** Official color of the line and of its number: data of the Paris metro, not design system tokens (decided by the Design System Lead). */
  color: string;
  numberColor: string;
}

export interface Review {
  name: string;
  score: string;
  text: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  district: string;
  price: string;
  description: string;
  /** Practical information of the detail screen (invented, to be validated). */
  address: string;
  hours: string;
  /** The menu, shown on the detail screen when there is one (invented, to be validated). */
  menu?: MenuGroup[];
  /** Rating shown under the tags (invented). */
  rating?: { score: string; count: number };
  /** Nearest metro station and its lines (the station is the one of the fictional address). */
  metro?: { station: string; lines: MetroLine[] };
  /** Reviews shown under the menu (invented). */
  reviews?: Review[];
  /** Dishes of the carousel under the menu: the illustration and its caption. */
  highlights?: { dish: "steak-frites" | "poisson" | "tatin"; label: string }[];
  /** Photo of the dining room, shown at the top of the detail screen (from the Figma mockup); without it, the yellow block with the logo mark. */
  photo?: string;
  /** Position of the pin on the illustrated map (viewBox 340 × 360). */
  x: number;
  y: number;
}

export const restaurants: Restaurant[] = [
  { id: "chez-marcel", name: "Chez Marcel", cuisine: "Française", district: "Marais", price: "€€€", description: "Une cuisine de bistrot généreuse, dans une salle chaleureuse.", address: "12 rue des Archives, 75004 Paris", hours: "12h00–14h30 · 19h00–22h30", menu: [{ title: "Entrées", dishes: [{ name: "Œuf mayonnaise", price: "9 €" }, { name: "Soupe à l’oignon gratinée", price: "12 €" }] }, { title: "Plats", dishes: [{ name: "Steak frites, sauce au poivre", price: "28 €" }, { name: "Poulet rôti, purée maison", price: "26 €" }, { name: "Poisson du jour, légumes de saison", price: "29 €" }] }, { title: "Desserts", dishes: [{ name: "Mousse au chocolat", price: "10 €" }, { name: "Tarte Tatin, crème fraîche", price: "11 €" }] }], highlights: [{ dish: "steak-frites", label: "Steak frites" }, { dish: "poisson", label: "Poisson du jour" }, { dish: "tatin", label: "Tarte Tatin" }], rating: { score: "4,6", count: 128 }, metro: { station: "Hôtel de Ville", lines: [{ number: "1", color: "#FFCE00", numberColor: "#000000" }, { number: "11", color: "#704B1C", numberColor: "#FFFFFF" }] }, reviews: [{ name: "Julie", score: "5/5", text: "Ambiance chaleureuse et un steak frites excellent." }, { name: "Marc", score: "4/5", text: "Service rapide, parfait pour un dîner d’équipe." }], photo: chezMarcelPhoto, x: 212, y: 185 },
  { id: "trattoria-luna", name: "Trattoria Luna", cuisine: "Italienne", district: "Bastille", price: "€€", description: "Des pâtes fraîches et des pizzas au feu de bois, à partager.", address: "8 rue de la Roquette, 75011 Paris", hours: "12h00–14h30 · 19h00–23h00", x: 238, y: 238 },
  { id: "sakura-izakaya", name: "Sakura Izakaya", cuisine: "Japonaise", district: "Opéra", price: "€€", description: "Des petits plats japonais à partager, pour une soirée entre collègues.", address: "5 rue Sainte-Anne, 75001 Paris", hours: "12h00–14h00 · 19h00–22h30", x: 128, y: 150 },
  { id: "le-petit-zinc", name: "Le Petit Zinc", cuisine: "Française", district: "Montmartre", price: "€€", description: "Un bistrot de quartier avec une grande table pour les groupes.", address: "21 rue des Abbesses, 75018 Paris", hours: "12h00–15h00 · 19h00–22h30", x: 118, y: 56 },
  { id: "casa-mezze", name: "Casa Mezze", cuisine: "Libanaise", district: "Canal Saint-Martin", price: "€€", description: "Des mezzés colorés et une terrasse près du canal.", address: "14 quai de Valmy, 75010 Paris", hours: "12h00–14h30 · 19h00–23h00", x: 232, y: 98 },
];

export const districts = ["Marais", "Bastille", "Opéra", "Montmartre", "Canal Saint-Martin"];
export const cuisines = ["Française", "Italienne", "Japonaise", "Libanaise"];

export const days = [
  { value: "2026-12-08", label: "Mardi 8 décembre" },
  { value: "2026-12-09", label: "Mercredi 9 décembre" },
  { value: "2026-12-10", label: "Jeudi 10 décembre" },
  { value: "2026-12-11", label: "Vendredi 11 décembre" },
];

// Time slots shown under "Heure": 19h00 to 21h30, every 30 minutes. 19:30 and 21:00 are full (greyed, not touchable);
// 20:30 looks free and turns out to be taken at the confirmation (the "no longer available" message).
export const times = [
  { value: "19:00", label: "19h00", full: false },
  { value: "19:30", label: "19h30", full: true },
  { value: "20:00", label: "20h00", full: false },
  { value: "20:30", label: "20h30", full: false },
  { value: "21:00", label: "21h00", full: true },
  { value: "21:30", label: "21h30", full: false },
];
export const unavailableTime = "20:30";

export const guests = Array.from({ length: 10 }, (_, i) => ({
  value: String(i + 1),
  label: i === 0 ? "1 personne" : `${i + 1} personnes`,
}));
