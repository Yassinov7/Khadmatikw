import type { Metadata } from "next";
import { FootballCompetitionPage } from "@/components/FootballCompetitionPage";
import { footballCompetitions } from "@/lib/football-competitions";
import { buildPageMetadata } from "@/lib/seo";

const competition = footballCompetitions["afc-champions-league"];
export const metadata: Metadata = buildPageMetadata({ title: `${competition.name} | معلومات المشاهدة في الكويت`, description: `${competition.intro.slice(0, 145)}`, path: "/football/afc-champions-league", keywords: [competition.name, `مباريات ${competition.name}`, "اشتراك رياضي الكويت"] });
export default function CompetitionPage() { return <FootballCompetitionPage competition={{ ...competition, path: "/football/afc-champions-league" }} />; }
