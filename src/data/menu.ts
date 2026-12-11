export type MenuCategory = "all" | "signature" | "starters" | "desserts";

export interface SignatureDish {
  id: string;
  name: string;
  price: string;
  image: string;
  alt: string;
}

export interface FullMenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: Exclude<MenuCategory, "all">;
}

export const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Menu", href: "#menu", id: "menu" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Reservation", href: "#reservation", id: "reservation" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: "alfredo-pasta",
    name: "Creamy Alfredo Pasta",
    price: "$14",
    image: "/assets/dish-alfredo-pasta.jpg",
    alt: "Creamy Alfredo Pasta",
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    price: "$16",
    image: "/assets/dish-margherita-pizza.jpg",
    alt: "Margherita Pizza",
  },
  {
    id: "grilled-steak",
    name: "Grilled Steak",
    price: "$28",
    image: "/assets/dish-grilled-steak.jpg",
    alt: "Grilled Steak",
  },
  {
    id: "chocolate-lava-cake",
    name: "Chocolate Lava Cake",
    price: "$10",
    image: "/assets/dish-chocolate-lava-cake.jpg",
    alt: "Chocolate Lava Cake",
  },
];

export const FULL_MENU_ITEMS: FullMenuItem[] = [
  {
    id: "fm-alfredo",
    name: "Creamy Alfredo Pasta",
    description:
      "Silky fettuccine tossed in aged parmesan cream, roasted garlic, and fresh sweet basil.",
    price: "$14",
    category: "signature",
  },
  {
    id: "fm-margherita",
    name: "Margherita Pizza",
    description:
      "Wood-fired blistered sourdough crust, San Marzano tomato sauce, fior di latte, and basil.",
    price: "$16",
    category: "signature",
  },
  {
    id: "fm-steak",
    name: "Grilled Steak",
    description:
      "Char-grilled prime tenderloin glazed with rosemary herb butter, roasted garlic, and demi-glace.",
    price: "$28",
    category: "signature",
  },
  {
    id: "fm-samay-baji",
    name: "Newa Samay Baji Platter",
    description:
      "Traditional beaten rice, spiced grilled choila, black soybeans, bara, and achar.",
    price: "$15",
    category: "starters",
  },
  {
    id: "fm-haku-choila",
    name: "Smoked Haku Choila",
    description:
      "Char-roasted spiced meat marinated in mustard oil, ginger, garlic, and fenugreek.",
    price: "$13",
    category: "starters",
  },
  {
    id: "fm-bara",
    name: "Crispy Lentil Bara & Chatamari",
    description:
      "Savory black-lentil patties paired with crisp rice-flour crepe and house tomato relish.",
    price: "$11",
    category: "starters",
  },
  {
    id: "fm-lava-cake",
    name: "Chocolate Lava Cake",
    description:
      "Warm dark chocolate fondant dusted with cocoa and topped with fresh raspberries & blackberries.",
    price: "$10",
    category: "desserts",
  },
  {
    id: "fm-juju-dhau",
    name: "Juju Dhau & Honey",
    description:
      "Velvety Bhaktapur-style king curd finished with wildflower honey and toasted pistachios.",
    price: "$8",
    category: "desserts",
  },
];

export const RESERVATION_TIMES = [
  { value: "12:00 PM", label: "12:00 PM (Lunch)" },
  { value: "1:30 PM", label: "1:30 PM (Lunch)" },
  { value: "5:30 PM", label: "5:30 PM (Early Dinner)" },
  { value: "7:00 PM", label: "7:00 PM (Dinner)" },
  { value: "8:30 PM", label: "8:30 PM (Dinner)" },
  { value: "9:30 PM", label: "9:30 PM (Late Dinner)" },
] as const;

