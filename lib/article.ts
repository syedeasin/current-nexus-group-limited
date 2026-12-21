import { sanitizePostDom } from "@/lib/sanitize-html";

/**
 * Splits a saved article into the blocks the page design draws differently:
 * plain text sections, the FAQ, the inquiry card and the reference list. The
 * editor stores ordinary HTML; the special blocks are recognised by shape, and
 * anything that doesn't fit stays plain text, so no content can go missing.
 */
export interface ArticleLink {
  label: string;
  href: string;
}

export type ArticleBlock =
  | { kind: "text"; id: string; heading: string; html: string }
  | { kind: "faq"; id: string; heading: string; html: string; questions: { id: string; question: string; answer: string; answerHtml: string }[] }
  | { kind: "inquiry"; id: string; heading: string; html: string; links: ArticleLink[] }
  | { kind: "references"; id: string; heading: string; links: ArticleLink[] };

const FAQ_HEADING = /\b(frequently asked|faqs?\b|questions fréquentes|foire aux questions)/i;
const REFERENCES_HEADING = /(references|références|sources)\s*$/i;

const text = (node: Node) => (node.textContent ?? "").replace(/\s+/g, " ").trim();
const htmlOf = (nodes: Element[]) => nodes.map((node) => node.outerHTML).join("");

function linksIn(element: Element): ArticleLink[] {
  return [...element.querySelectorAll("a[href]")].map((link) => ({ label: text(link), href: link.getAttribute("href") ?? "" })).filter((link) => link.label);
}

/** A paragraph made only of links, with separators such as "·" between them. */
function isLinkLine(element: Element | undefined): element is Element {
  if (element?.tagName !== "P" || !element.querySelector("a[href]")) return false;
  const rest = linksIn(element).reduce((line, link) => line.replace(link.label, ""), text(element));
  return /^[\s·•|/,–-]*$/.test(rest);
}

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Photo + italic line → figure with caption; tables get roles and a wrapper. */
function prepare(body: HTMLElement, tableLabel: string) {
  const doc = body.ownerDocument;

  for (const image of body.querySelectorAll("img")) {
    image.setAttribute("loading", "lazy");
    image.setAttribute("decoding", "async");
  }

  for (const image of [...body.children].filter((node) => node.tagName === "IMG" || (node.tagName === "P" && node.children.length === 1 && node.firstElementChild?.tagName === "IMG" && !text(node)))) {
    const figure = doc.createElement("figure");
    const next = image.nextElementSibling;
    image.replaceWith(figure);
    figure.append(image.tagName === "IMG" ? image : image.firstElementChild!);
    const caption = next?.tagName === "P" && next.children.length === 1 ? next.firstElementChild : null;
    if (next && caption?.tagName === "EM" && text(caption) === text(next)) {
      const figcaption = doc.createElement("figcaption");
      figcaption.append(...caption.childNodes);
      figure.append(figcaption);
      next.remove();
    }
  }

  for (const table of body.querySelectorAll("table")) {
    const rows = [...table.querySelectorAll("tr")];
    const headed = rows.length > 1 && rows[0].querySelectorAll("th").length === rows[0].children.length;
    const stacks = headed && rows.every((row) => row.children.length === 2 && !row.querySelector("[colspan],[rowspan]"));
    const wrapper = doc.createElement("div");
    wrapper.className = stacks ? "prose-table prose-table--stack" : "prose-table";
    table.replaceWith(wrapper);
    wrapper.append(table);
    if (stacks) {
      // The stacked phone layout changes `display`, which drops table semantics in some browsers.
      table.setAttribute("role", "table");
      table.querySelectorAll("thead, tbody").forEach((group) => group.setAttribute("role", "rowgroup"));
      rows.forEach((row, index) => {
        row.setAttribute("role", "row");
        [...row.children].forEach((cell) => cell.setAttribute("role", index === 0 ? "columnheader" : "cell"));
      });
    } else {
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-label", tableLabel);
      wrapper.setAttribute("tabindex", "0");
    }
  }
}

function toBlock(id: string, heading: string, nodes: Element[]): ArticleBlock {
  if (FAQ_HEADING.test(heading)) {
    const first = nodes.findIndex((node) => node.tagName === "H3");
    const questions: { question: string; answer: Element[] }[] = [];
    for (const node of first < 0 ? [] : nodes.slice(first)) {
      if (node.tagName === "H3") questions.push({ question: text(node), answer: [] });
      else questions[questions.length - 1].answer.push(node);
    }
    if (questions.length > 1 && questions.every((item) => item.question && item.answer.length > 0)) {
      return {
        kind: "faq",
        id,
        heading,
        html: htmlOf(nodes.slice(0, first)),
        questions: questions.map((item, index) => ({
          id: `${id}-${index + 1}`,
          question: item.question,
          answer: item.answer.map(text).join(" "),
          answerHtml: htmlOf(item.answer),
        })),
      };
    }
  }

  if (REFERENCES_HEADING.test(heading) && nodes.length === 1 && /^[UO]L$/.test(nodes[0].tagName)) {
    const items = [...nodes[0].children];
    const links = linksIn(nodes[0]);
    if (links.length === items.length && items.every((item, index) => text(item) === links[index].label)) return { kind: "references", id, heading, links };
  }

  const last = nodes.at(-1);
  if (heading && nodes.length > 1 && isLinkLine(last) && nodes.slice(0, -1).every((node) => node.tagName === "P")) {
    return { kind: "inquiry", id, heading, html: htmlOf(nodes.slice(0, -1)), links: linksIn(last) };
  }

  return { kind: "text", id, heading, html: htmlOf(nodes) };
}

/** Sanitised again on output (it is also sanitised on save), then split at its H2 headings. */
export function parseArticle(html: string, tableLabel: string): ArticleBlock[] {
  const body = sanitizePostDom(html);
  prepare(body, tableLabel);

  const sections: { heading: string; nodes: Element[] }[] = [{ heading: "", nodes: [] }];
  for (const node of [...body.childNodes]) {
    if (node.nodeType === 3) {
      // Loose text (older posts) becomes a paragraph.
      if (!text(node)) continue;
      const paragraph = body.ownerDocument.createElement("p");
      paragraph.textContent = text(node);
      sections[sections.length - 1].nodes.push(paragraph);
    } else if (node.nodeType === 1) {
      const element = node as Element;
      if (element.tagName === "H2") {
        if (text(element)) sections.push({ heading: text(element), nodes: [] });
      } else if (text(element) || element.querySelector("img") || element.tagName === "IMG") {
        sections[sections.length - 1].nodes.push(element);
      }
    }
  }

  const used = new Set<string>();
  return sections
    .filter((section) => section.heading || section.nodes.length > 0)
    .map((section, index) => {
      const base = slugify(section.heading) || `section-${index + 1}`;
      let id = base;
      for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
      used.add(id);
      return toBlock(id, section.heading, section.nodes);
    });
}
