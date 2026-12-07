import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { PricingPlans } from "@/components/interactive";
import { Img, SectionLabel, cx } from "@/components/ui";

export const metadata: Metadata = { title: "Pricing" };

const tone = { brand: "text-brand", faded: "text-brand/[0.14]", accent: "text-accent" } as const;

export default async function PricingPage() {
  const page = await getPage("pricing");
  const cmp = page.compare;
  return (
    <>
      <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[80px]">
        <div className="container-x flex flex-col items-center gap-[80px] max-md:gap-[50px]">
          <Reveal delay={0.2} as="h1" className="t-h1 max-w-[1100px] text-center">
            {page.titleParts.map((p, i) => (
              <span key={i} className={tone[p.tone as keyof typeof tone]}>
                {p.text}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.4} className="w-full">
            <PricingPlans plans={page.plans} />
          </Reveal>
        </div>
      </section>
      <section className="section-x pb-[120px] max-md:pb-[80px]">
        <div className="container-x flex flex-col gap-[80px] max-md:gap-[48px]">
          <Reveal delay={0.2} className="mx-auto flex w-[640px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{cmp.label}</SectionLabel>
            <h2 className="t-h2 text-brand">{cmp.title}</h2>
          </Reveal>
          <Reveal delay={0.6} className="overflow-x-auto">
            <div className="flex min-w-[720px] flex-col">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-[10px] bg-brand p-[20px] text-[18px] leading-[18px] font-medium text-white capitalize">
                <span>Features</span>
                {cmp.columns.map((c) => (
                  <span key={c} className="text-center">
                    {c}
                  </span>
                ))}
              </div>
              {cmp.rows.map((r, i) => (
                <div
                  key={r.feature + i}
                  className={cx("grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-[10px] p-[20px]", i % 2 === 0 ? "bg-[rgba(111,53,51,0.04)]" : "bg-white")}
                >
                  <span className="t-body !text-brand">{r.feature}</span>
                  {r.values.map((v, j) => (
                    <span key={j} className="flex justify-center">
                      {typeof v === "boolean" ? (
                        <Img src={v ? cmp.checkIcon : cmp.crossIcon} alt={v ? "Yes" : "No"} className="size-[24px]" />
                      ) : (
                        <span className="t-body !text-brand">{v}</span>
                      )}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
