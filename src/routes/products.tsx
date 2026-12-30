import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductGrid } from "@/components/store/ProductCard";
import { StoreLayout } from "@/components/store/StoreLayout";
import { productsQuery } from "@/lib/store-queries";

type ProductsSearch = { category?: string };

export const Route = createFileRoute("/products")({
  validateSearch: (search: Record<string, unknown>): ProductsSearch => ({
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  loaderDeps: ({ search }) => ({ category: search.category }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(productsQuery(deps.category)),
  component: ProductsPage,
});

function ProductsPage() {
  const { category } = Route.useSearch();
  const { data } = useSuspenseQuery(productsQuery(category));

  return (
    <StoreLayout>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-black text-primary">
          {category ? "المنتجات" : "كل المنتجات"}
        </h1>
        {category ? (
          <Link to="/products" className="text-sm font-medium text-primary">
            إزالة الفلتر
          </Link>
        ) : null}
      </div>
      {data.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">لا توجد منتجات.</p>
      ) : (
        <ProductGrid products={data} />
      )}
    </StoreLayout>
  );
}