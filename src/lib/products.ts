export interface Product {
  id: string;
  title: string;
  description: string;
  priceUSD: number;
  imageUrl: string;
  category: string;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "Ultimate Design System",
    description: "Complete Figma design kit with 500+ components",
    priceUSD: 49,
    imageUrl: "/placeholder.svg",
    category: "Design",
  },
  {
    id: "2",
    title: "Creator's Toolkit Pro",
    description: "Presets, templates, and automation scripts",
    priceUSD: 79,
    imageUrl: "/placeholder.svg",
    category: "Bundle",
  },
  {
    id: "3",
    title: "Social Media Mastery",
    description: "10-hour video course on growing your audience",
    priceUSD: 129,
    imageUrl: "/placeholder.svg",
    category: "Course",
  },
  {
    id: "4",
    title: "Icon Pack Essential",
    description: "2000+ hand-crafted SVG icons",
    priceUSD: 29,
    imageUrl: "/placeholder.svg",
    category: "Assets",
  },
  {
    id: "5",
    title: "Notion Life OS",
    description: "All-in-one productivity system template",
    priceUSD: 39,
    imageUrl: "/placeholder.svg",
    category: "Template",
  },
  {
    id: "6",
    title: "E-book: The Creator Economy",
    description: "200-page guide to monetizing your passion",
    priceUSD: 19,
    imageUrl: "/placeholder.svg",
    category: "E-book",
  },
];
