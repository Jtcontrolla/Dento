import PageHeader from "@/components/ui/PageHeader";
import ShopClient from "@/components/products/ShopClient";

export const metadata = {
  title: "Shop",
  description: "Shop DENTO Daily Care Toothpaste and bundles.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shop DENTO"
        title={<>The <em className="italic text-azure">collection.</em></>}
        intro="Everything you need for a better brushing ritual — starting with our signature Daily Care Toothpaste."
      />
      <ShopClient />
    </>
  );
}
