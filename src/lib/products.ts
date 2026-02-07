export interface Product {
  id: string;
  name?: string;     // DB column
  title?: string;    // Legacy/Mock
  description: string;
  price?: number;    // DB column
  priceUSD?: number; // Legacy/Mock
  imageUrl?: string; // Legacy/Mock
  image_url?: string; // DB column
  file_url?: string;  // DB column
  category?: string;
  user_id?: string;
  created_at?: string;
  theme?: 'minimal' | 'bold' | 'neon';
  primary_color?: string;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "Ultimate Design System",
    name: "Ultimate Design System",
    description: "Complete Figma design kit with 500+ components",
    priceUSD: 49,
    price: 49,
    imageUrl: "/placeholder.svg",
    category: "Design",
  },
  {
    id: "2",
    title: "Creator's Toolkit Pro",
    name: "Creator's Toolkit Pro",
    description: "Presets, templates, and automation scripts",
    priceUSD: 79,
    price: 79,
    imageUrl: "/placeholder.svg",
    category: "Bundle",
  },
];
