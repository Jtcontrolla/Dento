import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import { site } from "@/lib/site";
import { IMG } from "@/lib/utils";

export const metadata = { title: "Contact", description: "Get in touch with DENTO customer care." };

export default function ContactPage() {
  const items = [
    { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, label: "Customer care", value: site.contact.phone },
    { icon: MapPin, label: "Manufacturer", value: `${site.contact.manufacturer}, ${site.contact.location}` },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>We’d love to <em className="italic text-azure">hear from you.</em></>} intro="Questions about an order, our ingredients or stocking DENTO? Send us a note." />
      <section className="bg-frost py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <ul className="space-y-8">
              {items.map(({ icon: Icon, label, value, href }) => (
                <Reveal as="li" key={label} className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ice text-azure"><Icon size={19} strokeWidth={1.5} /></span>
                  <div>
                    <p className="eyebrow text-ink/50">{label}</p>
                    {href ? <a href={href} className="mt-1 block font-serif text-2xl text-navy hover:underline">{value}</a> : <p className="mt-1 font-serif text-2xl text-navy">{value}</p>}
                  </div>
                </Reveal>
              ))}
            </ul>
            <p className="mt-8 text-xs text-ink/50">Contact details are placeholders as shown on current packaging artwork.</p>
            <Reveal className="relative mt-12 hidden aspect-[4/3] overflow-hidden rounded-[28px] lg:block">
              <Image src={IMG("still-point.webp")} alt="Woman smiling and pointing to DENTO toothpaste" fill sizes="40vw" className="object-cover" />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
