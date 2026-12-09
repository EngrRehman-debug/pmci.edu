import type { Metadata } from "next";
import { getPage, getSite } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { SiteForm } from "@/components/interactive";
import { ArrowButton, Img, SectionLabel } from "@/components/ui";
import { Breadcrumbs, crumbsFor } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, meta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("contact");
  return meta({ title: `Contact: ${page.title}`, description: page.text, path: "/contact", image: page.heroImage.src });
}

export default async function ContactPage() {
  const [page, site] = await Promise.all([getPage("contact"), getSite()]);
  const c = site.contact;
  const crumbs = crumbsFor("contact", "Contact");
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="relative overflow-hidden section-x pt-[400px] pb-[90px] max-lg:pt-[300px] max-lg:pb-[70px] max-md:pt-[200px] max-md:pb-[50px]">
        <Img src={page.heroImage.src} alt={page.heroImage.alt} sizes="100vw" eager className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(90,42,40,0.25)_0%,rgba(120,63,61,0.6)_45%,#5a2a28_100%)]" />
        <Reveal delay={0.2} className="container-x relative flex flex-col items-center gap-[12px] text-center [&_a]:!text-white [&_li]:!text-white">
          <Breadcrumbs items={crumbs} center light />
          <SectionLabel light>{page.label}</SectionLabel>
          <h1 className="t-h1-sm max-w-[1000px] text-white">{page.title}</h1>
          <p className="t-body max-w-[640px] !text-white opacity-80">{page.text}</p>
        </Reveal>
      </section>

      {/* Info blocks */}
      <section className="section-x sec-pt half-pb">
        <div className="container-x grid grid-cols-4 gap-[20px] max-xl:grid-cols-2 max-md:grid-cols-1">
          {page.blocks.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.15} className="hairline card-shadow flex flex-col gap-[16px] rounded-[10px] bg-white p-[30px] max-md:p-[20px]">
              <h2 className="t-h5 text-brand">{b.title}</h2>
              <ul className="flex flex-col gap-[10px]">
                {b.items.map((it) => {
                  const email = it.match(/[\w.]+@[\w.]+/)?.[0];
                  const phone = it.match(/0\d{2}-\d{7}/)?.[0];
                  const href = email ? `mailto:${email}` : phone ? `tel:+92${phone.replace(/\D/g, "").slice(1)}` : undefined;
                  return (
                    <li key={it} className="t-body">
                      {href ? (
                        <a href={href} className="foot-link">
                          {it}
                        </a>
                      ) : (
                        it
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Inquiry form */}
      <section className="section-x half-py">
        <div className="container-x flex justify-between gap-[40px] max-lg:flex-col max-md:gap-[32px]">
          <Reveal delay={0.2} className="flex w-[430px] shrink-0 flex-col gap-[30px] max-lg:w-full">
            <div className="flex flex-col gap-[16px]">
              <SectionLabel>{page.inquiryLabel}</SectionLabel>
              <h2 className="t-h2 text-brand">{page.inquiryTitle}</h2>
              <p className="t-body">{page.inquiryText}</p>
            </div>
            <div className="relative h-[420px] overflow-hidden rounded-[10px] max-lg:h-[360px] max-md:h-[260px]">
              <Img src={page.image.src} alt={page.image.alt} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.4} className="w-[800px] max-w-full max-lg:w-full">
            <SiteForm fields={site.forms.contact.fields} submit={site.forms.contact.submit} card={false} />
          </Reveal>
        </div>
      </section>

      {/* Visit form */}
      <section className="bg-soft section-x sec-py">
        <div className="container-x flex flex-col gap-[40px] max-md:gap-[24px]">
          <Reveal delay={0.2} className="flex max-w-[760px] flex-col gap-[16px]">
            <SectionLabel>{page.visitLabel}</SectionLabel>
            <h2 className="t-h2 text-brand">{page.visitTitle}</h2>
            <p className="t-body">{page.visitText}</p>
          </Reveal>
          <Reveal delay={0.4}>
            <SiteForm fields={site.forms.visit.fields} submit={site.forms.visit.submit} />
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="section-x sec-py">
        <Reveal delay={0.2} className="container-x flex flex-col gap-[24px]">
          <div className="flex items-end justify-between gap-[20px] max-md:flex-col max-md:items-start">
            <div className="flex flex-col gap-[12px]">
              <SectionLabel>{page.mapLabel}</SectionLabel>
              <h2 className="t-h3 text-brand">{c.address}</h2>
            </div>
            <ArrowButton href={c.mapUrl} label={page.mapButton} variant="outline" />
          </div>
          <iframe src={c.mapEmbed} title={c.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[560px] w-full rounded-[10px] border-0 max-lg:h-[420px] max-md:h-[320px]" />
        </Reveal>
      </section>
    </>
  );
}
