import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";

import { StoreLayout } from "@/components/store/StoreLayout";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, setQuantity, remove, total } = useCart();

  return (
    <StoreLayout>
      <div className="collection-heading mb-6">
        <p className="text-sm text-muted-foreground">{items.length} منتجات</p>
        <h1 className="text-2xl font-semibold text-primary">سلة الشراء</h1>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">السلة فارغة.</p>
          <Link
            to="/products"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground"
          >
            تسوّق الآن
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-4 rounded-2xl border border-[#eed9d2] bg-white p-3 sm:p-4"
              >
                <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-[#f0e2dd] bg-[#f7f5f3]">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="size-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold text-primary">{product.name}</h3>
                  <p className="text-sm text-[#c37e6e]">
                    IQD {product.price.toLocaleString("en-US")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-primary"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-6 text-center font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-primary"
                  >
                    <Plus className="size-4" />
                  </button>
                  <button
                    onClick={() => remove(product.id)}
                    className="mr-2 flex size-8 items-center justify-center rounded-full text-red-500"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#eed9d2] bg-white p-4">
            <div className="flex items-center justify-between text-lg font-black text-primary">
              <span>المجموع</span>
              <span>{total.toLocaleString("ar-IQ")} د.ع</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="mt-4 inline-flex h-14 w-full items-center justify-center rounded-xl bg-primary text-base font-bold text-primary-foreground shadow-soft transition-colors hover:bg-[#3b302d]"
          >
            إتمام الطلب
          </Link>
        </>
      )}
    </StoreLayout>
  );
}