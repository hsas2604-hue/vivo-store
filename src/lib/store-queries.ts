import { queryOptions } from "@tanstack/react-query";
import type { HomeData, Product } from "./types";

const CATEGORIES = [
  { id: "1", name: "أساور", slug: "bracelets", image_url: "/images/bracelet-gold.svg" },
  { id: "2", name: "مناظر", slug: "sceneries", image_url: "/images/scenery-mountain.svg" },
];

const PRODUCTS: Product[] = [
  {
    id: "p1", name: "سوار ذهبي فاخر",
    description: "سوار ذهبي عيار 18 مصنوع يدوياً بتصميم أنيق يناسب جميع الإطلالات.",
    price: 15000, image_url: "/images/bracelet-gold.svg", category_slug: "bracelets",
  },
  {
    id: "p2", name: "سوار فضة أنيق",
    description: "سوار فضة إيطالي بتشطيب لامع، خفيف ومريح للاستخدام اليومي.",
    price: 12000, image_url: "/images/bracelet-silver.svg", category_slug: "bracelets",
  },
  {
    id: "p3", name: "منظر طبيعي جبلي",
    description: "لوحة فنية لمنظر جبلي خلاب بألوان طبيعية، مناسبة للديكور المنزلي.",
    price: 20000, image_url: "/images/scenery-mountain.svg", category_slug: "sceneries",
  },
  {
    id: "p4", name: "منظر بحر هادئ",
    description: "لوحة لمنظر بحر هادئ تعطي إحساساً بالراحة والاسترخاء.",
    price: 18000, image_url: "/images/scenery-sea.svg", category_slug: "sceneries",
  },
  {
    id: "p5", name: "سوار مطاطي رياضي",
    description: "سوار مطاطي مرن مناسب للرياضة والاستخدام اليومي، متوفر بعدة ألوان.",
    price: 8000, image_url: "/images/bracelet-sport.svg", category_slug: "bracelets",
  },
  {
    id: "p6", name: "منظر غروب الشمس",
    description: "لوحة فنية لغروب شمس ساحر بألوان دافئة تبعث الهدوء.",
    price: 22000, image_url: "/images/scenery-sunset.svg", category_slug: "sceneries",
  },
];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const homeQuery = queryOptions<HomeData>({
  queryKey: ["home"],
  queryFn: async () => {
    await delay(300);
    return {
      categories: CATEGORIES,
      latest: PRODUCTS.slice(0, 4),
      bestSellers: PRODUCTS.slice(2, 6),
    };
  },
});

export const productsQuery = (category?: string) =>
  queryOptions<Product[]>({
    queryKey: ["products", category ?? "all"],
    queryFn: async () => {
      await delay(300);
      if (!category) return PRODUCTS;
      return PRODUCTS.filter((p) => p.category_slug === category);
    },
  });

export const productQuery = (id: string) =>
  queryOptions<Product | null>({
    queryKey: ["product", id],
    queryFn: async () => {
      await delay(200);
      return PRODUCTS.find((p) => p.id === id) ?? null;
    },
  });