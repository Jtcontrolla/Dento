import CheckoutClient from "@/components/checkout/CheckoutClient";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <section className="min-h-[70vh] bg-frost pt-[calc(var(--header-h)+3.5rem)]">
      <div className="container-x pb-8">
        <p className="eyebrow text-azure">Checkout</p>
        <h1 className="display mt-4 text-[clamp(3rem,7vw,6rem)] text-navy">Almost <em className="italic text-azure">there.</em></h1>
      </div>
      <CheckoutClient />
    </section>
  );
}
