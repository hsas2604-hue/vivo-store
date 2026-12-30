import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowRight, ShoppingCart } from "lucide-react";

import { StoreLayout } from "@/components/store/StoreLayout";
import { useCart } from "@/lib/cart";
import { productQuery } from "@/lib/store-queries";

export const Route = createFileRoute("/product/$id")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(productQuery(params.id)),
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQuery(id));
  const { add } = useCart();
  const router = useRouter();

  if (!product) {
    return (
      <StoreLayout>
        <p className="py-20 text-center text-muted-foreground">المنتج غير موجود.</p>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <button
        onClick={() => router.history.back()}
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
      >
        <ArrowRight className="size-4" /> رجوع
      </button>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-3xl bg-muted">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="size-full object-cover"
            />
          ) : null}
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-black text-primary md:text-3xl">{product.name}</h1>
          <p className="mt-3 text-lg font-bold text-gold">
            {product.price.toLocaleString("ar-IQ")} د.ع
          </p>
          <p className="mt-4 leading-relaxed text-secondary-foreground">
            {product.description}
          </p>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <button
              onClick={() => add(product)}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary text-base font-bold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02]"
            >
              <ShoppingCart className="size-5" /> أضف إلى السلة
            </button>
            <Link
              to="/cart"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary text-base font-bold text-primary"
            >
              عرض السلة
            </Link>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}