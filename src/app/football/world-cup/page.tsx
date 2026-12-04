import type { Metadata } from "next";
import { FootballCompetitionPage } from "@/components/FootballCompetitionPage";
import { footballCompetitions } from "@/lib/football-competitions";
import { buildPageMetadata } from "@/lib/seo";

const competition = footballCompetitions["world-cup"];

export const metadata: Metadata = buildPageMetadata({
  title: `${competition.name} | أرشيف دليل المشاهدة`,
  description: competition.intro.slice(0, 145),
  path: "/football/world-cup",
  keywords: [competition.name, `مشاهدة ${competition.name}`, "اشتراك قنوات رياضية"],
  noIndex: true,
});

export default function CompetitionPage() {
  return <FootballCompetitionPage competition={{ ...competition, path: "/football/world-cup" }} />;
}
