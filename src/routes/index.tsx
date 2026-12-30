import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Truck } from "lucide-react";

import { ProductGrid } from "@/components/store/ProductCard";
import { StoreLayout } from "@/components/store/StoreLayout";
import { WelcomeLogo } from "@/components/store/WelcomeLogo";
import { homeQuery } from "@/lib/store-queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vivo | أساور ومناظر بتوصيل لكل العراق" },
      { name: "description", content: "تسوّق أحدث الأساور والمناظر من Vivo. توصيل لكل محافظات العراق." },
      { property: "og:title", content: "Vivo | أساور ومناظر بتوصيل لكل العراق" },
      { property: "og:description", content: "تسوّق أحدث الأساور والمناظر من Vivo. توصيل لكل محافظات العراق." },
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

function SectionTitle({ title, to }: { title: string; to?: boolean }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <h2 className="text-xl font-bold text-foreground md:text-2xl">
        {title}
        <span className="mt-1.5 block h-1 w-10 rounded-full bg-gold" />
      </h2>
      {to ? (
        <Link to="/products" className="inline-flex items-center gap-1 text-sm font-medium text-primary">
          عرض الكل <ArrowLeft className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}

function Index() {
  const { data } = useSuspenseQuery(homeQuery);

  return (
    <StoreLayout>
      <h1 className="sr-only">Vivo</h1>
      <WelcomeLogo />
      <section className="mt-2 flex justify-center">
        <Link
          to="/products"
          className="inline-flex h-14 w-full items-center justify-center rounded-full bg-primary px-10 text-base font-bold text-primary-foreground shadow-soft transition-transform hover:scale-[1.02] md:w-auto md:min-w-72"
        >
          اطلب الآن
        </Link>
      </section>

      <section className="mt-6 text-xs font-medium text-secondary-foreground md:text-sm">
        <div className="flex items-center justify-center gap-2 rounded-2xl bg-secondary px-3 py-3">
          <Truck className="size-5 shrink-0 text-gold" /> <span className="min-w-0">توصيل لكل العراق</span>
        </div>
      </section>

      <section className="mt-10">
        <SectionTitle title="الأقسام" />
        <div className="grid grid-cols-2 gap-3 md:gap-6">
          {data.categories.map((c) => (
            <Link
              key={c.id}
              to="/products"
              search={{ category: c.slug }}
              className="group relative aspect-square overflow-hidden rounded-3xl bg-muted md:aspect-[16/10]"
            >
              {c.image_url ? (
                <img
                  src={c.image_url}
                  alt={c.name}
                  width={1000}
                  height={1000}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-lg font-bold text-primary-foreground md:text-2xl">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle title="أحدث المنتجات" to />
        <ProductGrid products={data.latest} />
      </section>

      {data.bestSellers.length > 0 ? (
        <section className="mt-12">
          <SectionTitle title="الأكثر طلباً" to />
          <ProductGrid products={data.bestSellers} />
        </section>
      ) : null}
    </StoreLayout>
  );
}