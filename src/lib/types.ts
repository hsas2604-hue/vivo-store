export type Category = {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  category_slug: string;
};

export type HomeData = {
  categories: Category[];
  latest: Product[];
  bestSellers: Product[];
};

export type CartItem = {
  product: Product;
  quantity: number;
};