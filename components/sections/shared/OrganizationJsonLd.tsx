import { getLocale, getTranslations } from "next-intl/server";
import { entries, str } from "@/lib/page-content/read";
import { absoluteUrl } from "@/lib/seo";
import { LAUNCH_SEO } from "@/lib/seo-launch";
import { siteConfig } from "@/site.config";

/**
 * Who the company is, for search engines and AI assistants: name, logo,
 * description, email, addresses and social profiles. Contact details are the
 * ones edited in the dashboard (Pages → Footer, Pages → Contact), so this
 * never disagrees with the visible page. `website` adds the WebSite entry and
 * belongs on the homepage only.
 */
export default async function OrganizationJsonLd({ website = false }: { website?: boolean }) {
  const [locale, footer, contact] = await Promise.all([getLocale(), getTranslations("footer"), getTranslations("contact")]);
  const email = footer.has("contact.email" as never) ? footer("contact.email" as never).trim() : "";
  const phone = footer.has("contact.phone" as never) ? footer("contact.phone" as never).trim() : "";
  const offices = (contact.has("offices" as never) ? entries(contact.raw("offices" as never)) : [])
    .map(([, office]) => ({ name: str(office, "name"), address: str(office, "address") }))
    .filter((office) => office.address);
  // Placeholder ("#") and hidden profiles are left out.
  const profiles = (footer.has("socialLinks" as never) ? entries(footer.raw("socialLinks" as never)) : [])
    .filter(([, link]) => str(link, "show") !== "false" && /^https?:\/\//i.test(str(link, "href")))
    .map(([, link]) => str(link, "href"));

  const organizationId = `${absoluteUrl("/")}#organization`;
  const organization = {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    // The registered name as the client writes it (logo, revision 1213 addresses).
    legalName: siteConfig.contact.officeName,
    alternateName: ["CurrentNexus", "CNX"],
    url: absoluteUrl("/"),
    logo: absoluteUrl(siteConfig.logo),
    description: LAUNCH_SEO["/"].description,
    ...(email ? { email } : {}),
    ...(phone ? { telephone: phone } : {}),
    ...(offices.length > 0
      ? { address: offices.map(({ name, address }) => ({ "@type": "PostalAddress", ...(name ? { name } : {}), streetAddress: address })) }
      : {}),
    ...(email
      ? { contactPoint: { "@type": "ContactPoint", contactType: "sales", email, url: absoluteUrl(`/${locale}/contact`) } }
      : {}),
    ...(profiles.length > 0 ? { sameAs: profiles } : {}),
  };
  const graph = website
    ? [
        organization,
        {
          "@type": "WebSite",
          "@id": `${absoluteUrl("/")}#website`,
          name: siteConfig.name,
          url: absoluteUrl("/"),
          inLanguage: locale,
          publisher: { "@id": organizationId },
        },
      ]
    : [organization];
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />;
}
