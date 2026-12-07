import type { Metadata } from "next";
import { getPage, getSite } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { AdmissionForm } from "@/components/forms";
import { Img } from "@/components/ui";
import { Globe, Mail, MapPin, Phone } from "@/components/icons";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const [page, site] = await Promise.all([getPage("contact"), getSite()]);
  const c = site.contact;
  const info = [
    { Icon: Phone, label: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    { Icon: Mail, label: c.email, href: `mailto:${c.email}` },
    { Icon: MapPin, label: c.shortAddress, href: c.mapUrl },
    { Icon: Globe, label: c.website, href: `https://${c.website}` },
  ];
  return (
    <>
      <section className="relative flex h-[802px] items-end overflow-hidden section-x pb-[120px] max-md:h-[600px] max-md:pb-[80px]">
        <Img src={page.hero.image} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(111,53,51,0) 0%, #6f3533 100%)" }} />
        <Reveal delay={0.2} className="container-x relative flex flex-col items-center gap-[20px] text-center">
          <h1 className="t-h1 max-w-[700px] text-white capitalize">{page.hero.title}</h1>
          <p className="t-body max-w-[600px] !text-white opacity-80">{page.hero.text}</p>
        </Reveal>
      </section>
      <section className="section-x py-[120px] max-md:py-[80px]">
        <div className="container-x flex justify-between gap-[40px] max-lg:flex-col">
          <Reveal delay={0.2} className="relative h-[700px] w-[500px] shrink-0 overflow-hidden rounded-[10px] max-lg:h-[480px] max-lg:w-full max-md:h-[320px]">
            <Img src={page.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.4} className="w-[750px] max-w-full">
            <AdmissionForm subjects={site.forms.subjects} programs={site.forms.programs} submitLabel={page.submitLabel} card={false} withConsent />
          </Reveal>
        </div>
      </section>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <Reveal delay={0.2} className="container-x flex flex-col gap-[40px]">
          <iframe
            src={c.mapEmbed}
            title="Map"
            loading="lazy"
            className="h-[701px] w-full rounded-[10px] border-0 max-lg:h-[480px] max-md:h-[320px]"
          />
          <div className="grid grid-cols-4 gap-[20px] max-lg:grid-cols-2 max-md:grid-cols-1">
            {info.map(({ Icon, label, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-[14px]">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[8px] bg-accent text-white">
                  <Icon className="size-[18px]" />
                </span>
                <span className="t-link18 text-brand transition-colors duration-300 group-hover:text-accent">{label}</span>
              </a>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
