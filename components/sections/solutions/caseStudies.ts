import { getCaseStudyCards, type CaseStudyHighlight } from "@/lib/data/news";
import { num, str } from "@/lib/page-content/read";
import type { MessageTree } from "@/lib/page-content/tree";

/** Published Case Studies posts for a section: `count` (default 3), sorted by the words in `match`. */
export async function sectionCases(locale: string, data: MessageTree): Promise<CaseStudyHighlight[]> {
  return getCaseStudyCards(locale, Math.max(1, Math.min(6, num(data, "count", 3))), str(data, "match").split(","));
}

/** "1.2 MWp + 488 kWh · Commercial rooftop with peak shaving" */
export function caseRequirements(item: CaseStudyHighlight): string {
  return [item.details.capacity, item.details.application].filter(Boolean).join(" · ");
}
