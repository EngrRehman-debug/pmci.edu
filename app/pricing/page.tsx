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
      <section className="section-x hero-pt half-pb">
        <div className="container-x flex flex-col items-center gap-[120px] max-lg:gap-[80px] max-md:gap-[60px]">
          <Reveal delay={0.2} y={30} as="h1" className="ffs-normal t-h1 w-[1000px] max-w-full text-center !tracking-[-0.02em]">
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
      <section className="section-x half-pt sec-pb">
        <div className="container-x flex flex-col sec-gap">
          <Reveal delay={0.2} className="mx-auto flex w-[630px] max-w-full flex-col items-center gap-[20px] text-center">
            <SectionLabel>{cmp.label}</SectionLabel>
            <h3 className="t-h2 text-brand">{cmp.title}</h3>
          </Reveal>
          <Reveal delay={0.6} threshold={0.5} className="overflow-x-auto">
            <div className="flex min-w-[720px] flex-col gap-[20px] max-lg:min-w-[1140px]">
              <div className="flex items-center justify-between text-[20px] leading-[20px] font-semibold text-brand">
                <span className="w-[300px]">Features</span>
                <div className="flex w-[780px] justify-between">
                  {cmp.columns.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col">
                {cmp.rows.map((r, i) => (
                  <div
                    key={r.feature + i}
                    className={cx("flex items-center justify-between rounded-[10px] p-[20px]", i % 2 === 0 ? "bg-[rgba(111,53,51,0.04)]" : "bg-white")}
                  >
                    <span className="w-[350px] text-[14px] leading-[14px] text-brand capitalize">{r.feature}</span>
                    <div className="flex w-[750px] justify-between">
                      {r.values.map((v, j) =>
                        typeof v === "boolean" ? (
                          <Img key={j} src={v ? cmp.checkIcon : cmp.crossIcon} alt={v ? "Yes" : "No"} className="size-[16px]" />
                        ) : (
                          <span key={j} className="text-[14px] leading-[14px] text-brand">
                            {v}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
