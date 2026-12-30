import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { CartProvider } from "@/lib/cart";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: () => (
    <CartProvider>
      <Outlet />
    </CartProvider>
  ),
});