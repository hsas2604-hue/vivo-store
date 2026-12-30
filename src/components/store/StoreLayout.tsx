import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";
import { useCart } from "@/lib/cart";

export function StoreLayout({ children }: { children: ReactNode }) {
  const { count } = useCart();
  return (
    <div className="store-shell">
      <div className="seasonal-decoration seasonal-decoration-left" aria-hidden="true">
        <span className="decoration-star">✦</span>
        <span className="pine-tree" />
      </div>
      <div className="seasonal-decoration seasonal-decoration-right" aria-hidden="true">
        <span className="decoration-star">✦</span>
        <span className="pine-tree" />
      </div>
      <header className="sticky top-0 z-40 border-b border-[#eadbd6] bg-[#fffdfb]/95 backdrop-blur">
        <div className="mx-auto flex h-[4.5rem] max-w-[1320px] items-center justify-between px-4 sm:px-7">
          <Link
            to="/"
            className="order-1 text-[1.65rem] font-black tracking-[0.12em] text-primary"
            aria-label="Vivo الرئيسية"
          >
            VIVO<span className="text-gold">.</span>
          </Link>
          <nav className="order-2 flex items-center gap-3 sm:gap-5">
            <Link
              to="/products"
              className="hidden text-sm font-medium text-secondary-foreground transition-colors hover:text-primary sm:block"
            >
              تسوّق
            </Link>
            <Link
              to="/cart"
              className="relative inline-flex size-11 items-center justify-center rounded-full bg-primary text-white transition-transform hover:scale-105"
              aria-label={`سلة الشراء، ${count} منتجات`}
            >
              <ShoppingBag className="size-[1.1rem]" strokeWidth={1.7} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>
      <main className="shop-content mx-auto max-w-[1320px] px-4 pb-20 pt-8 sm:px-7 md:pt-12">
        {children}
      </main>
      <footer className="relative z-10 border-t border-[#eadbd6] bg-[#faf5f2] py-7 text-center text-sm text-secondary-foreground">
        <p className="font-semibold tracking-wide">VIVO</p>
        <p className="mt-1 text-xs">اختيارات أنيقة • توصيل لكل العراق</p>
        <p className="mt-4 text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} Vivo — جميع الحقوق محفوظة
        </p>
      </footer>
    </div>
  );
}