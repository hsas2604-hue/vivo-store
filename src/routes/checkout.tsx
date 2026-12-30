import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { StoreLayout } from "@/components/store/StoreLayout";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });

  if (submitted) {
    return (
      <StoreLayout>
        <div className="py-20 text-center">
          <h1 className="text-2xl font-black text-primary">تم استلام طلبك! 🎉</h1>
          <p className="mt-3 text-secondary-foreground">
            تم تسجيل طلبك تجريبياً على هذا الجهاز. لن تصل تفاصيل الطلب إلى المتجر قبل ربط خدمة الطلبات.
          </p>
          <button
            onClick={() => router.navigate({ to: "/" })}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground"
          >
            العودة للرئيسية
          </button>
        </div>
      </StoreLayout>
    );
  }

  if (items.length === 0) {
    return (
      <StoreLayout>
        <p className="py-20 text-center text-muted-foreground">السلة فارغة.</p>
      </StoreLayout>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clear();
    setSubmitted(true);
  };

  return (
    <StoreLayout>
      <div className="collection-heading mb-6">
        <p className="text-sm text-muted-foreground">باقي خطوة واحدة</p>
        <h1 className="text-2xl font-semibold text-primary">إتمام الطلب</h1>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-4 rounded-3xl border border-[#eed9d2] bg-white p-4 sm:p-7">
        <Field label="الاسم الكامل" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Field label="رقم الهاتف" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required type="tel" />
        <Field label="المحافظة / المدينة" value={form.city} onChange={(v) => setForm({ ...form, city: v })} required />
        <Field label="العنوان بالتفصيل" value={form.address} onChange={(v) => setForm({ ...form, address: v })} required />

        <div className="rounded-2xl border border-[#eed9d2] bg-[#fffaf8] p-4">
          <div className="flex items-center justify-between text-lg font-black text-primary">
            <span>المجموع</span>
            <span>{total.toLocaleString("ar-IQ")} د.ع</span>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex h-14 w-full items-center justify-center rounded-xl bg-primary text-base font-bold text-primary-foreground shadow-soft transition-colors hover:bg-[#3b302d]"
        >
          تأكيد الطلب التجريبي
        </button>
      </form>
    </StoreLayout>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-secondary-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="h-12 w-full rounded-xl border border-[#eadbd6] bg-white px-4 text-primary outline-none transition-colors focus:border-[#c98d7e]"
      />
    </label>
  );
}