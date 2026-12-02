import CartPageClient from "@/components/cart/CartPageClient";

export const metadata = { title: "Your bag" };

export default function CartPage() {
  return (
    <section className="min-h-[70vh] bg-frost pt-[calc(var(--header-h)+3.5rem)]">
      <div className="container-x pb-8">
        <p className="eyebrow text-azure">Your bag</p>
        <h1 className="display mt-4 text-[clamp(3rem,7vw,6rem)] text-navy">Ready when <em className="italic text-azure">you are.</em></h1>
      </div>
      <CartPageClient />
    </section>
  );
}
