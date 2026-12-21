import { getTranslations } from "next-intl/server";
import { Facebook, Instagram, LinkedIn, XTwitter } from "@/components/icons/SocialIcons";
import { cn } from "@/lib/utils";

/** Instagram has no web share address for a link, so its icon opens the Instagram homepage. */
const INSTAGRAM_HOME_URL = "https://www.instagram.com/";

/** "Share on social:" with the four networks on one line. */
export default async function ShareLinks({ url, title, dark = false }: { url: string; title: string; dark?: boolean }) {
  const t = await getTranslations("news");
  const link = encodeURIComponent(url);
  const networks = [
    { name: "Facebook", Icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${link}` },
    { name: "Instagram", Icon: Instagram, href: INSTAGRAM_HOME_URL },
    { name: "X", Icon: XTwitter, href: `https://twitter.com/intent/tweet?url=${link}&text=${encodeURIComponent(title)}` },
    { name: "LinkedIn", Icon: LinkedIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}` },
  ];

  return (
    <div className={cn("flex flex-wrap items-center gap-16", dark ? "text-white" : "text-neutral-1")}>
      <span className="text-[16px] font-semibold leading-[24px] tracking-[-0.5px]">{t("shareLabel")}</span>
      <ul className="flex items-center gap-16">
        {networks.map(({ name, Icon, href }) => (
          <li key={name} className="flex">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("shareAriaLabel", { network: name })}
              className={cn(
                "rounded-4 transition-colors duration-[var(--dur-fast)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-reduce:transition-none",
                dark ? "hover:text-secondary" : "hover:text-accent"
              )}
            >
              <Icon size={24} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
