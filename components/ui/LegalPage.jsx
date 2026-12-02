import PageHeader from "./PageHeader";

export default function LegalPage({ title, sections }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} intro="Placeholder policy text for the DENTO demonstration website. Replace with reviewed legal copy before launch." />
      <section className="bg-frost py-20">
        <div className="container-x max-w-3xl space-y-10">
          {sections.map(([h, p]) => (
            <div key={h}>
              <h2 className="display text-3xl text-navy">{h}</h2>
              <p className="mt-3 leading-relaxed text-ink/70">{p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
