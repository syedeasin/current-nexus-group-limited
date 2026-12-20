import { getTranslations } from "next-intl/server";
import StatItem from "@/components/ui/StatItem";
import { entries, num, str } from "@/lib/page-content/read";

// Figma "Stats": 2 columns with 16px / 32px gaps on mobile, 2 columns with no
// column gap and 40px row gap on tablet, then 4 equal columns 32px apart from 1024.
export default async function StatsRow() {
  const t = await getTranslations("home.about");
  const stats = entries(t.raw("stats" as never));

  return (
    <div className="grid grid-cols-2 gap-x-16 gap-y-32 md:gap-x-0 md:gap-y-40 lg:grid-cols-4 lg:gap-32">
      {stats.map(([id, stat]) => (
        <StatItem
          key={id}
          variant="figma"
          value={num(stat, "number")}
          suffix={str(stat, "suffix") || undefined}
          label={str(stat, "label")}
        />
      ))}
    </div>
  );
}
