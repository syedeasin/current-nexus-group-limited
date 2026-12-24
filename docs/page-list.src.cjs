// Builds docs/CNX-Page-List-1224.html (printed to PDF with headless Chrome).
const fs = require("fs");
const B = "http://13.62.105.206";
const L = (p) => `<a href="${B}${p}">${p}</a>`;
const row = (cells) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
const live = '<span class="b live">Live</span>';
const hid = '<span class="b hid">Hidden</span>';
const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row).join("")}</tbody></table>`;

const phase1 = [
  ["1", "Homepage", L("/en"), "Rebuilt to final Figma", live],
  ["2", "About Us: Why Choose CNX", L("/en/about/why-choose-cnx"), "Rebuilt to final Figma", live],
  ["3", "Solar Panels collection", L("/en/manufacturing/solar-panels"), "Rebuilt to final Figma", live],
  ["4", "BESS collection", "/en/manufacturing/bess", "Hidden (no BESS products yet)", hid],
  ["5", "BC Solar Panels product page", L("/en/manufacturing/solar-panels/bc"), "Rebuilt to final Figma", live],
  ["6", "Residential solution", L("/en/solutions-projects/solutions/residential"), "Rebuilt to final Figma", live],
  ["7", "Commercial &amp; Industrial solution", L("/en/solutions-projects/solutions/commercial-and-industrial"), "Rebuilt to final Figma", live],
  ["8", "News", L("/en/news"), "Rebuilt to final Figma", live],
  ["9", "RE Analysis", "/en/news/re-analysis", "Hidden (no posts yet)", hid],
  ["10", "Knowledge Database", "/en/news/knowledge-database", "Hidden (no posts yet)", hid],
  ["11", "Events", "/en/news/events", "Hidden (no posts yet)", hid],
  ["12", "News article page", L("/en/news/hjt-vs-topcon-vs-bc-solar-panels-efficiency-yield-and-best-use"), "Rebuilt to final Figma", live],
  ["13", "Downloads", L("/en/service/downloads"), "Rebuilt to final Figma", live],
  ["14", "Contact", L("/en/contact"), "Rebuilt to final Figma", live],
];

const added = [
  ["Tier 1 Brands collection", L("/en/tier-1-brands"), "Brand collection", live],
  ["Tongwei brand page", L("/en/tier-1-brands/tongwei"), "Brand page", live],
  ["HiTHIUM brand page", L("/en/tier-1-brands/hithium"), "Brand page", live],
  ["JA Solar, Growatt, Deye, Solis, GoodWe (5 brand pages)", "/en/tier-1-brands/&lt;brand&gt;", "Brand page", hid],
  ["Solutions overview", L("/en/solutions-projects/solutions"), "S&amp;P overview", live],
  ["Renewable Projects overview", L("/en/solutions-projects/renewable-projects"), "S&amp;P overview", live],
  ["Utilities solution", L("/en/solutions-projects/solutions/utilities"), "S&amp;P detail", live],
  ["Virtual Power Plant solution", L("/en/solutions-projects/solutions/virtual-power-plant"), "S&amp;P detail", live],
  ["Supply Chain Financing solution", L("/en/solutions-projects/solutions/supply-chain-financing"), "S&amp;P detail", live],
  ["Grid-Tie project", L("/en/solutions-projects/renewable-projects/grid-tie"), "S&amp;P detail", live],
  ["Off-Grid project", L("/en/solutions-projects/renewable-projects/offgrid"), "S&amp;P detail", live],
  ["Project Financing", L("/en/solutions-projects/renewable-projects/project-financing"), "S&amp;P detail", live],
  ["HJT Solar Panels product page", L("/en/manufacturing/solar-panels/hjt"), "Product page", live],
  ["N-Type TOPCon product page", L("/en/manufacturing/solar-panels/topcon"), "Product page", live],
  ["ODM &amp; Private Label", L("/en/manufacturing/solar-panels/odm"), "Service page", live],
  ["Revamping &amp; Replacement", L("/en/manufacturing/solar-panels/revamping"), "Service page", live],
  ["Case Studies list", "/en/news/case-studies", "Case studies", hid],
  ["Case study page", "/en/news/&lt;case&gt;", "Case studies", hid],
  ["Privacy Policy", L("/en/privacy-policy"), "Legal page", live],
  ["Cookie Policy", L("/en/cookie-policy"), "Legal page", live],
  ["Terms of Use", L("/en/terms"), "Legal page", live],
  ["Search results", L("/en/search?q=hjt"), "Utility page", live],
].map((r, i) => [String(i + 1), ...r]);

const news = [
  ["HJT solar panels explained", "/en/news/hjt-solar-panels-explained-how-heterojunction-technology-works"],
  ["HJT vs TOPCon vs BC", "/en/news/hjt-vs-topcon-vs-bc-solar-panels-efficiency-yield-and-best-use"],
  ["What is a BESS?", "/en/news/what-is-a-battery-energy-storage-system-bess-components-and-uses"],
  ["Private label solar panels for ODM buyers", "/en/news/private-label-solar-panels-a-guide-for-odm-buyers"],
  ["Choosing a solar + BESS provider", "/en/news/how-to-choose-a-solar-bess-solution-provider-for-epc-projects"],
  ["HJT vs TOPCon for utility solar", "/en/news/hjt-vs-topcon-for-utility-solar-cost-yield-and-lcoe-analysis"],
].map(([t, p], i) => [String(i + 1), t, L(p)]);

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>CNX Energy — Page List</title><style>
@page{size:A4;margin:16mm 14mm}
body{font-family:"Segoe UI",system-ui,sans-serif;color:#111;font-size:10.5pt;line-height:1.45;margin:0}
.hero{background:#0b0f1a;color:#fff;border-radius:12px;padding:26px 30px;margin-bottom:18px}
.eye{color:#d7a84e;font-weight:700;letter-spacing:.12em;font-size:9pt}
h1{font-size:24pt;margin:6px 0 4px;line-height:1.1}
.hero p{color:#c9cdd6;margin:4px 0 0}
.hero a{color:#fff}
.stats{display:flex;gap:10px;margin:0 0 18px}
.stat{flex:1;border:1px solid #e3e5ea;border-radius:10px;padding:12px 14px}
.stat b{display:block;font-size:20pt;line-height:1}
.stat span{color:#555;font-size:9pt}
h2{font-size:14pt;border-top:2px solid #111;padding-top:10px;margin:22px 0 8px;break-after:avoid}
p.note{background:#f5f6f8;border-left:3px solid #d7a84e;padding:8px 12px;border-radius:4px;margin:6px 0 10px}
table{width:100%;border-collapse:collapse;margin:6px 0 4px;font-size:9.5pt}
th{background:#0b0f1a;color:#fff;text-align:left;padding:7px 8px;font-weight:600}
td{border-bottom:1px solid #e6e8ec;padding:6px 8px;vertical-align:top}
tr{break-inside:avoid}
td:first-child{color:#777;width:22px}
a{color:#1d3f8f;word-break:break-all}
.b{display:inline-block;border-radius:20px;padding:1px 8px;font-size:8.5pt;font-weight:600}
.live{background:#e5f6ea;color:#1c7a3a}.hid{background:#f1f1f1;color:#666}
ul{margin:4px 0 8px;padding-left:18px}li{margin:2px 0}
.foot{color:#888;font-size:8.5pt;border-top:1px solid #e3e5ea;margin-top:24px;padding-top:8px}
</style></head><body>
<div class="hero"><div class="eye">PAGE LIST · 24 DECEMBER 2026</div><h1>CNX Energy Website<br>Pages Built, With Links</h1>
<p>Every page of the website, what was in the first delivery and what was added after it. All links open the live site.</p>
<p>Website: <a href="${B}/en">${B.replace("http://", "")}/en</a> &nbsp;·&nbsp; Dashboard: <a href="${B}/dashboard">${B.replace("http://", "")}/dashboard</a></p></div>
<div class="stats">
<div class="stat"><b>14</b><span>pages in the first delivery (Phase 1)</span></div>
<div class="stat"><b>+26</b><span>pages added after Phase 1</span></div>
<div class="stat"><b>40</b><span>pages in total</span></div>
<div class="stat"><b>×2</b><span>English and French versions</span></div>
</div>
<p class="note"><b>How to read this.</b> "Live" pages are public now. "Hidden" pages are built and stay in the dashboard; they are switched off until their content arrives (for example no BESS products or no events yet) and can be turned on any time from Dashboard → Settings → Page visibility or by publishing their content.</p>

<h2>1. First delivery — Phase 1 (14 pages)</h2>
<p>Built from 13 August, first live on 21 September, last Phase 1 delivery 2 October. All Phase 1 pages were later rebuilt to the final Figma design.</p>
${table(["#", "Page", "Link", "Since Phase 1", "Status"], phase1)}
<p>Also in Phase 1: mega menu, 404 page, French version, and the dashboard (posts, pages editor, downloads library, media, inquiries, users, settings, SEO, sitemap).</p>

<h2>2. Added after Phase 1 (26 pages)</h2>
${table(["#", "Page", "Link", "Layout", "Status"], added)}
<p>Layouts used by these pages: brand collection, brand page, S&amp;P overview, S&amp;P detail, product page, service page, case studies (list + page), legal page, utility (search).</p>

<h2>3. Published news articles (content, same article layout)</h2>
${table(["#", "Article", "Link"], news)}

<h2>4. Other work after Phase 1</h2>
<ul>
<li>Every page rebuilt to the final Figma design, with motion and scroll animation; WCAG 2.1 AA checks (headings, keyboard, contrast, menus).</li>
<li>Client revisions 1008, 1022, 1201, 1214 and 1223 (banners, datasheets, news, Tier 1 content).</li>
<li>SEO and GEO from the launch form: titles, descriptions, keywords, H1s, GEO answers and FAQs on the English pages.</li>
<li>Downloads: 52 datasheets (CurrentWave, Tongwei, HiTHIUM) with filters, EN and FR.</li>
<li>Dashboard additions: page show/hide, footer and social editor, legal pages and cookie banner, contact form builder, Tier 1 brand manager, case studies, product quote forms with file upload, per-product floating bar and FAQ card.</li>
<li>Speed: every page about 35–40% lighter (December 2026).</li>
</ul>
<div class="foot">CNX Energy website · Page list prepared 24 December 2026 · Live site ${B}</div>
</body></html>`;
fs.writeFileSync(__dirname + "/CNX-Page-List-1224.html", html);
