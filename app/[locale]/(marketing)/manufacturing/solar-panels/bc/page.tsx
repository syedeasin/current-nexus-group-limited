import type { Metadata } from "next";
import BlockPage from "@/components/sections/blocks/BlockPage";
import { getBlockPage } from "@/lib/block-pages/config";
import { blockPageMetadata } from "@/lib/block-pages/metadata";
import { assertPageVisible } from "@/lib/page-visibility";

const page = getBlockPage("backContact")!;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return blockPageMetadata(page, locale);
}

/** Manufacturing → Solar Panels → Back-Contact (client revision 1201). Copy: Dashboard → Pages. */
export default async function SolarPanelProductPage() {
  await assertPageVisible(page.href);
  return <BlockPage pageKey={page.key} />;
}
