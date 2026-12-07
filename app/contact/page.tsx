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
      <section className="relative overflow-hidden section-x pt-[560px] pb-[100px] max-lg:pt-[300px] max-lg:pb-[80px] max-md:pt-[200px] max-md:pb-[60px]">
        <Img src={page.hero.image} alt="" eager className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_0%,rgba(0,0,0,0)_46.2594%,#6f3533_100%)] max-md:bg-[linear-gradient(rgba(0,0,0,0)_0%,rgba(0,0,0,0)_30%,#6f3533_100%)]" />
        <Reveal delay={0.2} className="container-x relative flex flex-col items-center gap-[8px] text-center">
          <h1 className="t-h1 text-white">{page.hero.title}</h1>
          <p className="t-body max-w-[640px] !text-white opacity-70">{page.hero.text}</p>
        </Reveal>
      </section>
      <section className="section-x sec-pt half-pb">
        <div className="container-x flex justify-between max-lg:flex-col max-lg:gap-[40px] max-md:gap-[32px]">
          <Reveal delay={0.2} className="relative h-[500px] w-[430px] shrink-0 overflow-hidden rounded-[10px] max-lg:h-[863px] max-lg:w-full max-md:aspect-[430/500] max-md:h-auto">
            <Img src={page.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={0.4} className="w-[800px] max-w-full pl-[50px] max-lg:w-full max-lg:pl-0">
            <AdmissionForm subjects={site.forms.subjects} programs={site.forms.programs} submitLabel={page.submitLabel} card={false} withConsent submitVariant="secondary" submitFullOnPhone />
          </Reveal>
        </div>
      </section>
      <section className="section-x half-pt sec-pb">
        <Reveal delay={0.2} className="container-x flex flex-col gap-[20px]">
          <iframe src={c.mapEmbed} title="Map" loading="lazy" className="h-[701px] w-full rounded-[10px] border-0 max-lg:aspect-[1300/701] max-lg:h-auto" />
          <div className="grid grid-cols-4 gap-[12px] max-lg:grid-cols-2 max-md:grid-cols-1">
            {info.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="hairline group flex items-center gap-[10px] rounded-[10px] py-[5px] pr-[10px] pl-[5px]"
              >
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[6px] bg-accent text-white">
                  <Icon className="size-[24px]" />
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
