import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/products/ProductDetail";
import ProductCard from "@/components/products/ProductCard";
import Reveal, { SectionHeading } from "@/components/ui/Reveal";
import { getProduct, getRelated, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product not found" };
  return { title: p.name, description: p.short };
}

function PageSkeleton() {
  return <div className="sky-gradient min-h-screen pt-40" aria-busy="true" />;
}

export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = getRelated(slug, 3);

  return (
    <>
      <ProductDetail product={product} />
      <section className="bg-mist py-24 md:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="You may also like" title={<>Complete the <em className="italic text-azure">ritual.</em></>} />
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
