import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="product-card group min-w-0 overflow-hidden p-0">
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <div className="product-card-image">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
          />
        ) : null}
        </div>
        <div className="px-3 pt-3 text-right sm:px-4 sm:pt-4">
          <h3 className="line-clamp-2 min-h-11 text-sm font-semibold leading-6 text-primary sm:text-base">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
            {product.description}
          </p>
          <p className="mt-3 text-sm font-medium tracking-wide text-[#c37e6e]">
            IQD {product.price.toLocaleString("en-US")}
          </p>
        </div>
      </Link>
      <div className="px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
        <button
          type="button"
          onClick={() => add(product)}
          className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#f7eeeb] px-2 text-xs font-medium text-[#ad7669] transition-colors hover:bg-[#efdfda] sm:text-sm"
          aria-label={`أضف ${product.name} إلى السلة`}
        >
          <ShoppingBag className="size-4" strokeWidth={1.7} />
          أضف إلى السلة
        </button>
      </div>
    </article>
  );
}