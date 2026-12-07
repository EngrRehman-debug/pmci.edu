import type { Metadata } from "next";
import { getCollection, getPage } from "@/lib/content";
import { SplitHero } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { TeamDirectory } from "@/components/interactive";

export const metadata: Metadata = { title: "Team" };

export default async function TeamPage() {
  const [page, team, deps] = await Promise.all([getPage("team"), getCollection("team"), getCollection("teamDepartments")]);
  return (
    <>
      <SplitHero image={page.hero.image} title={page.hero.title} text={page.hero.text} button={page.hero.button} contentWidth={700} align="center" textWidth={650} />
      <section className="section-x pt-[60px] pb-[120px] max-md:pt-[40px] max-md:pb-[80px]">
        <Reveal delay={0.2} className="container-x">
          <TeamDirectory title={page.filterTitle} placeholder={page.searchPlaceholder} departments={deps} members={team} />
        </Reveal>
      </section>
    </>
  );
}
