import DOMPurify from "isomorphic-dompurify";
import { siteConfig } from "@/site.config";

// Tags/attrs the Tiptap editor (rich-text-editor.tsx) can actually produce.
// Anything else — script, style, iframe, event handlers, etc. — is stripped
// because it's simply not in these lists; DOMPurify replaces the default
// allowlist entirely when ALLOWED_TAGS/ALLOWED_ATTR are given.
const ALLOWED_TAGS = [
  "p",
  "br",
  "strong",
  "em",
  "s",
  "h2",
  "h3",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
  "img",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
];

const ALLOWED_ATTR = ["href", "target", "rel", "src", "alt", "class", "colspan", "rowspan", "scope"];

const SITE_ORIGIN = new URL(siteConfig.url).origin;

let hooksRegistered = false;

// Same-origin upload paths an <img> may point at. "/media/" is what
// lib/storage.ts hands out today (served by app/media/[...path]/route.ts);
// "/uploads/" is the raw public path older posts were saved with. Allowing
// only "/uploads/" silently stripped every image inserted after the switch to
// "/media/" — the editor showed it, the saved post did not.
const IMAGE_PATH_PREFIXES = ["/media/", "/uploads/"];

// img src must be a same-origin upload path. Rejects data: URIs
// (exfiltration/payload vector) and any external host outright.
function isAllowedImageSrc(src: string): boolean {
  if (!src) return false;
  if (IMAGE_PATH_PREFIXES.some((prefix) => src.startsWith(prefix))) return true;
  try {
    const resolved = new URL(src, siteConfig.url);
    return (
      resolved.origin === SITE_ORIGIN &&
      IMAGE_PATH_PREFIXES.some((prefix) => resolved.pathname.startsWith(prefix))
    );
  } catch {
    return false;
  }
}

/** A link to another page of this site ("/en/contact" or the full address). */
function isInternalHref(href: string): boolean {
  if (/^\/(?![/\\])/.test(href) || href.startsWith("#")) return true;
  try {
    return new URL(href).origin === SITE_ORIGIN;
  } catch {
    return false;
  }
}

function registerHooks() {
  if (hooksRegistered) return;
  hooksRegistered = true;

  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName === "A") {
      if (isInternalHref(node.getAttribute("href") ?? "")) {
        // Internal links stay in the same tab and keep their SEO value.
        node.removeAttribute("rel");
        node.removeAttribute("target");
      } else {
        node.setAttribute("rel", "noopener noreferrer nofollow");
        node.setAttribute("target", "_blank");
      }
    }

    if (node.tagName === "IMG") {
      const src = node.getAttribute("src") ?? "";
      if (!isAllowedImageSrc(src)) {
        node.remove();
      }
    }
  });
}

// The server-side security boundary for post content. Called from
// createPost/updatePost before the HTML ever reaches Prisma — the client
// editor's own output is convenience only, never trusted.
export function sanitizePostHtml(dirty: string): string {
  registerHooks();
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  });
}

/**
 * Article HTML for the public page: sanitised again as defence in depth, with
 * every table in a keyboard-focusable wrapper so a wide one scrolls sideways
 * on phones instead of stretching the page.
 */
export function renderPostHtml(html: string, tableLabel: string): string {
  const label = tableLabel.replace(/[&<>"]/g, "");
  return sanitizePostHtml(html)
    .replace(/<table/g, `<div class="prose-table" role="region" aria-label="${label}" tabindex="0"><table`)
    .replace(/<\/table>/g, "</table></div>");
}
