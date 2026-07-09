import catEarrings from "@/assets/cat-earrings.jpg";
import catNecklace from "@/assets/cat-necklace.jpg";
import catRings from "@/assets/cat-rings.jpg";
import catBangles from "@/assets/cat-bangles.jpg";
import catBridal from "@/assets/cat-bridal.jpg";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  originalPrice: number;
  price: number;
  tag: string;
  img: string;
  images: string[];
  description: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isTrending: boolean;
  reviews: Review[];
}

export const CATEGORIES = [
  { label: "Earrings", img: catEarrings },
  { label: "Necklaces", img: catNecklace },
  { label: "Chokers", img: product1 },
  { label: "Bangles", img: catBangles },
  { label: "Rings", img: catRings },
  { label: "Bridal Sets", img: catBridal }
];

export const mockProducts: Product[] = [
  {
    id: "p1",
    name: "Sérine Pearl Pendant Necklace",
    category: "Necklaces",
    originalPrice: 1400,
    price: 980,
    tag: "New Launch",
    img: product1,
    images: [product1, catNecklace, catBridal],
    description: "An elegant heirloom-grade necklace featuring a lustrous fresh-water pearl wrapped in a delicate 18k gold floral shell. Handcrafted to capture quiet luxury and timeless grace.",
    isBestSeller: true,
    isNewArrival: true,
    isTrending: false,
    reviews: [
      { author: "Léa M.", rating: 5, text: "Absolutely stunning pendant. It catches the light beautifully.", date: "2 days ago" }
    ]
  },
  {
    id: "p2",
    name: "Shaaha Solitaire Diamond Ring",
    category: "Rings",
    originalPrice: 6250,
    price: 4375,
    tag: "Best Seller",
    img: product2,
    images: [product2, catRings],
    description: "Our signature solitaire ring, featuring an ethically-sourced brilliant cut diamond set in a minimalist 18k rose gold band. Made to be worn and loved for a lifetime.",
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    reviews: [
      { author: "Priya R.", rating: 5, text: "Stunning craftsmanship. I get compliments on this ring every single day!", date: "3 days ago" }
    ]
  },
  {
    id: "p3",
    name: "Demi Gold Hoop Earrings",
    category: "Earrings",
    originalPrice: 1400,
    price: 980,
    tag: "Trending",
    img: product3,
    images: [product3, catEarrings],
    description: "Lightweight, everyday hoops hand-formed from solid 18k recycled gold. A clean, classic design that adds a soft golden glow to any outfit.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "p4",
    name: "Étoile Diamond Eternity Band",
    category: "Rings",
    originalPrice: 3070,
    price: 2149,
    tag: "Limited Edit",
    img: product4,
    images: [product4, catRings],
    description: "A continuous band of glittering pavé diamonds hand-set in recycled white gold. Perfect for stacking or making a quiet, sparkling statement.",
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true,
    reviews: [
      { author: "Chloe B.", rating: 5, text: "Dainty but packs a beautiful sparkle. Sizing was perfect.", date: "2 weeks ago" }
    ]
  },
  {
    id: "p5",
    name: "Aura Blossom Stud Earrings",
    category: "Earrings",
    originalPrice: 1200,
    price: 840,
    tag: "Girly",
    img: catEarrings,
    images: [catEarrings, product3],
    description: "Sweet blossom studs set with tiny sparkling diamonds. Handcrafted with a delicate girly design that feels Pinterest-aesthetic and fresh.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  },
  {
    id: "p6",
    name: "Jaipur Heritage Bangle",
    category: "Bangles",
    originalPrice: 2800,
    price: 1960,
    tag: "Heritage",
    img: catBangles,
    images: [catBangles],
    description: "A sleek, hand-carved bangle featuring textured gold detailing. Hand-finished by our master artisan in Jaipur in limited quantity.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "p7",
    name: "Luxe Flora Choker Sets",
    category: "Necklaces",
    originalPrice: 3500,
    price: 2450,
    tag: "Bridal",
    img: catNecklace,
    images: [catNecklace, catBridal, product1],
    description: "A magnificent floral choker capturing the romantic aesthetic of spring. Intricate vine work set with micro-diamonds.",
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false,
    reviews: []
  },
  {
    id: "p8",
    name: "Classic Diamond Eternity Ring",
    category: "Rings",
    originalPrice: 2100,
    price: 1470,
    tag: "Pinteresty",
    img: catRings,
    images: [catRings, product2, product4],
    description: "A classic eternity band that shines with minimalist elegance. Designed to go with every style.",
    isBestSeller: false,
    isNewArrival: false,
    isTrending: true,
    reviews: []
  },
  {
    id: "e1",
    name: "Silver Antique Jhumkas",
    category: "Earrings",
    originalPrice: 120,
    price: 79,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - silver. Material - alloy with silver coat. Length - 4 cm. Width - 2cm. Net quantity - 1. Imported by Shaaha collectives.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "e2",
    name: "Silver Drop Earrings",
    category: "Earrings",
    originalPrice: 150,
    price: 99,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - silver. Material - alloy with silver coat. Length - 6.5 cm. Width - 2.5 cm. Net quantity - 1. Imported by Shaaha collectives.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  },
  {
    id: "e3",
    name: "Pink & Silver Jhumkas",
    category: "Earrings",
    originalPrice: 120,
    price: 79,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - silver and pink. Material - alloy with silver coat. Length - 4 cm. Width - 2.5 cm. Net quantity - 1. Imported by Shaaha collectives.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "e4",
    name: "Gold & Silver Two-Tone Earrings",
    category: "Earrings",
    originalPrice: 99,
    price: 69,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - SILVER AND GOLD. Material - ALLOY WITH SILVER AND GOLD COATING. Length - 4 CM. Width - 2 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  },
  {
    id: "e5",
    name: "White & Black Beaded Jhumkas",
    category: "Earrings",
    originalPrice: 120,
    price: 79,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - WHITE AND BLACK. Material - ALLOY WITH BEADS. Length - 4 CM. Width - 2.5 cm. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "e6",
    name: "Pink, Black & Green Jhumkas",
    category: "Earrings",
    originalPrice: 120,
    price: 79,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - PINK, BLACK, GREEN. Material - ALLOY WITH GOLD COATED. Length - 4.5 CM. Width - 2.5 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  },
  {
    id: "e7",
    name: "Multicolor Oxidized Jhumkas",
    category: "Earrings",
    originalPrice: 150,
    price: 99,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - SILVER, PINK, BLUE, GREEN, RED. Material - ALLOY. Length - 6.5 CM. Width - 2.5 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "e8",
    name: "Black, Green, Red & Pink Earrings",
    category: "Earrings",
    originalPrice: 120,
    price: 79,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - BLACK, GREEN, RED, PINK. Material - ALLOY WITH GOLD COATED. Length - 5 CM. Width - 2 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  },
  {
    id: "e9",
    name: "Rani Pink & Multicolor Earrings",
    category: "Earrings",
    originalPrice: 150,
    price: 99,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - PINK, GREEN, BLACK, RANI PINK. Material - ALLOY WITH SILVER COATED. Length - 6.5 CM. Width - 2.5 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "e10",
    name: "Blue, Red, Merun & Green Earrings",
    category: "Earrings",
    originalPrice: 150,
    price: 99,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - BLUE, RED, MERUN, GREEN. Material - ALLOY WITH GOLD COATED. Length - 6.5 CM. Width - 2 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  },
  {
    id: "e11",
    name: "Pink, Merun & Yellow Earrings",
    category: "Earrings",
    originalPrice: 120,
    price: 69,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - PINK, MERUN, YELLOW, RED. Material - ALLOY WITH SILVER COATED. Length - 4CM. Width - 2 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "e12",
    name: "Peach, Red & Green Lotus Earrings",
    category: "Earrings",
    originalPrice: 120,
    price: 69,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - PEACH, RED, GREEN. Material - ALLOY. Length - 4 CM. Width - 2 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  },
  {
    id: "e13",
    name: "Silver Danglers",
    category: "Earrings",
    originalPrice: 150,
    price: 99,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - SILVER. Material - ALLOY WITH SILVER COATED. Length - 6.5 CM. Width - 3 XM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true,
    reviews: []
  },
  {
    id: "e14",
    name: "Green & Pink Vintage Studs",
    category: "Earrings",
    originalPrice: 100,
    price: 60,
    tag: "New",
    img: catEarrings,
    images: [catEarrings],
    description: "Colour - GREEN , PINK. Material - ALLOY WITH SILVER COATED. Length - 3.5 CM. Width - 2 CM. Net quantity - 1.",
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false,
    reviews: []
  }
];
