import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import type { ReactNode } from "react";
import { useCart } from "@/lib/cart";

export function StoreLayout({ children }: { children: ReactNode }) {
  const { count } = useCart();
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 border-b border-muted bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-2xl font-black tracking-tight text-primary">
            Vivo
          </Link>
          <nav className="flex items-center gap-5">
            <Link to="/products" className="text-sm font-medium text-secondary-foreground">
              المنتجات
            </Link>
            <Link to="/cart" className="relative inline-flex items-center">
              <ShoppingCart className="size-5 text-primary" />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-primary">
                  {count}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-4">{children}</main>
      <footer className="border-t border-muted bg-secondary py-6 text-center text-sm text-secondary-foreground">
        © {new Date().getFullYear()} Vivo — جميع الحقوق محفوظة
      </footer>
    </div>
  );
}