-- Client revision 1213 (13 Dec 2026). Data only. Saved Dashboard → Pages
-- content overrides the message-file defaults, so each change below is made
-- only where a saved page still holds the old default value: anything an
-- editor chose on purpose stays. Collections are stored whole (jsonb arrays
-- of [id, item] pairs), so their items are matched by their own label.

-- Home hero slide 1: "Inquiry 750W+" opens the Solar Panels page.
UPDATE "page_contents"
SET "data" = regexp_replace("data"::text,
  '"cta": "Inquiry 750W\+"([^{}]*)"ctaHref": "/contact"',
  '"cta": "Inquiry 750W+"\1"ctaHref": "/manufacturing/solar-panels"', 'g')::jsonb
WHERE "data"::text ~ '"cta": "Inquiry 750W\+"[^{}]*"ctaHref": "/contact"';

-- Home hero slide 3: "Explore Smart Solutions" opens the Virtual Power Plant page.
UPDATE "page_contents"
SET "data" = regexp_replace("data"::text,
  '"cta": "Explore Smart Solutions"([^{}]*)"ctaHref": "/contact"',
  '"cta": "Explore Smart Solutions"\1"ctaHref": "/solutions-projects/solutions/virtual-power-plant"', 'g')::jsonb
WHERE "data"::text ~ '"cta": "Explore Smart Solutions"[^{}]*"ctaHref": "/contact"';

-- Home "Our manufacturing products" heading.
UPDATE "page_contents"
SET "data" = replace("data"::text,
  '"One complete energy ecosystem. Three powerful solutions."',
  '"Solar Panels & BESS: An Integrated Energy System Built for Performance"')::jsonb
WHERE "data"::text LIKE '%"One complete energy ecosystem. Three powerful solutions."%';

-- Product cards still pointing at the old Dashboard-built Back-Contact page
-- go to the code-built /bc page (next.config.ts also redirects the old URL).
UPDATE "page_contents"
SET "data" = replace("data"::text,
  '"/manufacturing/solar-panels/bc-solar-panels"', '"/manufacturing/solar-panels/bc"')::jsonb
WHERE "data"::text LIKE '%"/manufacturing/solar-panels/bc-solar-panels"%';

-- Home "Built for reliable performance" carousel titles.
UPDATE "page_contents"
SET "data" = replace(replace(replace("data"::text,
  '"title": "Residential solar"', '"title": "Residential"'),
  '"title": "Commercial buildings"', '"title": "Commercial & Industrial"'),
  '"title": "Utility-Scale solar"', '"title": "Utilities"')::jsonb
WHERE "data"::text ~ '"title": "(Residential solar|Commercial buildings|Utility-Scale solar)"';

-- Footer: the placeholder phone number is hidden until the client sends the
-- real one (an empty phone is not shown). The two company addresses come
-- from site.config.ts.
UPDATE "page_contents"
SET "data" = replace("data"::text, '"phone": "+1 (000) 000-0000"', '"phone": ""')::jsonb
WHERE "data"::text LIKE '%"phone": "+1 (000) 000-0000"%';

-- Why Choose CNX, card 03 → Supply Chain Financing; card 04 → Contact.
UPDATE "page_contents"
SET "data" = regexp_replace("data"::text,
  '"cta": "Discuss Financing Options"([^{}]*)"ctaHref": "/contact"',
  '"cta": "Discuss Financing Options"\1"ctaHref": "/solutions-projects/solutions/supply-chain-financing"', 'g')::jsonb
WHERE "data"::text ~ '"cta": "Discuss Financing Options"[^{}]*"ctaHref": "/contact"';

UPDATE "page_contents"
SET "data" = regexp_replace("data"::text,
  '"cta": "Explore PV & BESS Solutions"([^{}]*)"ctaHref": "/manufacturing/bess"',
  '"cta": "Explore PV & BESS Solutions"\1"ctaHref": "/contact"', 'g')::jsonb
WHERE "data"::text ~ '"cta": "Explore PV & BESS Solutions"[^{}]*"ctaHref": "/manufacturing/bess"';

-- Solar Panels "Explore Our Solar Panels" → Downloads.
UPDATE "page_contents"
SET "data" = replace("data"::text, '"primaryCtaHref": "#products"', '"primaryCtaHref": "/service/downloads"')::jsonb
WHERE "pageKey" = 'manufacturing.solarPanels' AND "data"::text LIKE '%"primaryCtaHref": "#products"%';

-- "Explore our solutions" opened /solutions, which has no page; it now opens
-- the Solutions overview.
UPDATE "page_contents"
SET "data" = regexp_replace("data"::text,
  '"href": "/solutions"([^{}]*)"label": "Explore our solutions"',
  '"href": "/solutions-projects/solutions"\1"label": "Explore our solutions"', 'g')::jsonb
WHERE "data"::text ~ '"href": "/solutions"[^{}]*"label": "Explore our solutions"';

-- Solar Panels: a saved product-card list replaces the default list, so the
-- fifth card (Revamping) is added to any saved list that lacks it.
UPDATE "page_contents"
SET "data" = jsonb_set("data", '{manufacturing,solarPanels,products,items}',
  ("data" #> '{manufacturing,solarPanels,products,items}') || jsonb_build_array(jsonb_build_array('revamping', jsonb_build_object(
    'title', 'CurrentWave Revamping',
    'description', 'Customized replacement modules for existing PV plants, built around the original module size and project requirements.',
    'image', '/images/client/products/square/currentwave-revamping-full.webp',
    'href', '/manufacturing/solar-panels/revamping',
    'featured', ''))))
WHERE jsonb_typeof("data" #> '{manufacturing,solarPanels,products,items}') = 'array'
  AND NOT ("data" #> '{manufacturing,solarPanels,products,items}') @> '[["revamping"]]'::jsonb
  AND "data"::text NOT LIKE '%"/manufacturing/solar-panels/revamping"%';

-- Revamping: the related section now holds four cards.
UPDATE "page_contents"
SET "data" = replace("data"::text, '"heading": "Related service"', '"heading": "Related products and services"')::jsonb
WHERE "data"::text LIKE '%"heading": "Related service"%';
