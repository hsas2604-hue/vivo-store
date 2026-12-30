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
        className="mb-5 inline-flex items-center gap-1 text-sm font-medium text-[#ad7669] hover:text-primary"
      >
        <ArrowRight className="size-4" /> رجوع
      </button>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-3xl border border-[#eed9d2] bg-white p-3">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="size-full rounded-2xl bg-[#f7f5f3] object-cover"
            />
          ) : null}
        </div>

        <div className="flex flex-col rounded-3xl border border-[#eed9d2] bg-white p-5 sm:p-8">
          <p className="text-sm text-muted-foreground">من اختيارات Vivo</p>
          <h1 className="product-detail-title mt-2 text-2xl text-primary md:text-3xl">{product.name}</h1>
          <p className="mt-4 text-lg font-medium tracking-wide text-[#c37e6e]">
            IQD {product.price.toLocaleString("en-US")}
          </p>
          <p className="mt-4 leading-relaxed text-secondary-foreground">
            {product.description}
          </p>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <button
              onClick={() => add(product)}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-primary text-base font-bold text-primary-foreground shadow-soft transition-colors hover:bg-[#3b302d]"
            >
              <ShoppingCart className="size-5" /> أضف إلى السلة
            </button>
            <Link
              to="/cart"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[#e6c9bf] text-base font-semibold text-primary hover:bg-secondary"
            >
              عرض السلة
            </Link>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}