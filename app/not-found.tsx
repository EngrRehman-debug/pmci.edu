import { getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img } from "@/components/ui";

export default async function NotFound() {
  const page = await getPage("notFound");
  return (
    <section className="section-x py-[250px] max-lg:pt-[150px] max-lg:pb-[80px] max-md:pt-[125px] max-md:pb-[60px]">
      <Reveal delay={0.2} className="mx-auto flex w-[570px] max-w-full flex-col items-center gap-[50px] text-center max-lg:gap-[40px] max-md:gap-[32px]">
        <div className="flex flex-col items-center gap-[16px]">
          <Img src={page.image} alt="404" eager className="h-[240px] w-[570px] max-w-full max-md:aspect-[570/240] max-md:h-auto" />
          <p className="t-body">{page.text}</p>
        </div>
        <ArrowButton href={page.button.href} label={page.button.label} variant="outline" />
      </Reveal>
    </section>
  );
}
