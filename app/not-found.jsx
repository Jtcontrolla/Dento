import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-mist px-6 pt-[var(--header-h)] text-center">
      <p className="eyebrow text-azure">404</p>
      <h1 className="display mt-5 text-[clamp(3rem,8vw,7rem)] text-navy">Lost the <em className="italic text-azure">thread.</em></h1>
      <p className="mt-5 max-w-md text-ink/65">The page you’re looking for doesn’t exist. Let’s get you back to the ritual.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Back home</Link>
        <Link href="/shop" className="btn btn-outline-dark">Shop DENTO</Link>
      </div>
    </section>
  );
}
