import { getPage } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { ArrowButton, Img } from "@/components/ui";

export default async function NotFound() {
  const page = await getPage("notFound");
  return (
    <section className="section-x pt-[200px] pb-[120px] max-lg:pt-[160px] max-md:pt-[130px] max-md:pb-[80px]">
      <Reveal delay={0.2} className="container-x flex flex-col items-center gap-[40px] text-center">
        <Img src={page.image} alt="404" eager className="h-[240px] w-[570px] max-w-full" />
        <p className="t-body max-w-[420px]">{page.text}</p>
        <ArrowButton href={page.button.href} label={page.button.label} variant="dark" />
      </Reveal>
    </section>
  );
}
