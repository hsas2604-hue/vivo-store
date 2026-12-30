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
      <div className="collection-heading mb-6">
        <p className="text-xs text-muted-foreground sm:text-sm">
          {data.length} منتجات مختارة
        </p>
        <h1 className="text-2xl font-semibold text-primary">
          {category === "bracelets" ? "الأساور" : category === "sceneries" ? "المناظر" : "كل المنتجات"}
        </h1>
      </div>
      <div className="mb-6 flex justify-start">
        {category ? (
          <Link to="/products" className="text-sm font-medium text-[#ad7669] hover:text-primary">
            عرض كل المنتجات
          </Link>
        ) : null}
      </div>
      {data.length === 0 ? (
        <p className="rounded-2xl border border-[#eed9d2] bg-white py-20 text-center text-muted-foreground">
          لا توجد منتجات بهذا القسم حالياً.
        </p>
      ) : (
        <ProductGrid products={data} />
      )}
    </StoreLayout>
  );
}