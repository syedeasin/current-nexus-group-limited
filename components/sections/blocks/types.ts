import type { MessageTree } from "@/lib/page-content/tree";

/** Background of a content-block section: white and grey alternate down the page; dark is fixed. */
export type BlockTone = "white" | "muted" | "dark";

export interface BlockProps {
  data: MessageTree;
  tone: BlockTone;
}
