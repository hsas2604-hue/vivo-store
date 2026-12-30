import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ProductGrid } from "@/components/store/ProductCard";
import { StoreLayout } from "@/components/store/StoreLayout";
import { homeQuery } from "@/lib/store-queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vivo | اختيارات أنيقة لكل يوم" },
      { name: "description", content: "اكتشف تشكيلة Vivo من الأساور والقطع المميزة مع توصيل لكل العراق." },
      { property: "og:title", content: "Vivo | اختيارات أنيقة لكل يوم" },
      { property: "og:description", content: "اكتشف تشكيلة Vivo من الأساور والقطع المميزة مع توصيل لكل العراق." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(homeQuery),
  component: Index,
  errorComponent: () => (
    <StoreLayout>
      <p className="py-20 text-center text-muted-foreground">ما گدرنا نحمّل المنتجات. حدّث الصفحة وحاول مرة ثانية.</p>
    </StoreLayout>
  ),
  notFoundComponent: () => (
    <StoreLayout>
      <p className="py-20 text-center text-muted-foreground">الصفحة غير موجودة.</p>
    </StoreLayout>
  ),
});

function SectionTitle({
  title,
  products,
}: {
  title: string;
  products: { price: number }[];
}) {
  const startingPrice = Math.min(...products.map((product) => product.price));

  return (
    <div className="collection-heading mb-5">
      <p className="text-xs font-medium tracking-wide text-muted-foreground sm:text-sm">
        ابتداءً من {startingPrice.toLocaleString("ar-IQ")} د.ع للقطعة
      </p>
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-semibold text-primary sm:text-[1.8rem]">{title}</h2>
        <Link
          to="/products"
          search={{ category: title === "أساور" ? "bracelets" : "sceneries" }}
          className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
          aria-label={`عرض كل ${title}`}
        >
          <ArrowLeft className="size-4" />
        </Link>
      </div>
    </div>
  );
}

function Index() {
  const { data } = useSuspenseQuery(homeQuery);

  return (
    <StoreLayout>
      <h1 className="sr-only">Vivo — اختيارات أنيقة لكل يوم</h1>
      <div className="mb-8 flex items-center justify-between border-b border-[#ead8d1] pb-5">
        <p className="text-xs text-muted-foreground sm:text-sm">اختيارات أنيقة • توصيل لكل العراق</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#ad7669] transition-colors hover:text-primary"
        >
          كل المنتجات <ArrowLeft className="size-4" />
        </Link>
      </div>

      {data.categories.map((category) => {
        const categoryProducts = data.latest.filter(
          (product) => product.category_slug === category.slug,
        );
        if (categoryProducts.length === 0) return null;

        return (
          <section key={category.id} className="mb-14 md:mb-20">
            <SectionTitle title={category.name} products={categoryProducts} />
            <ProductGrid products={categoryProducts} />
          </section>
        );
      })}
    </StoreLayout>
  );
}