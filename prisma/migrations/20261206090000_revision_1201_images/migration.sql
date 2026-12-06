-- Client revision 1201 (6 Dec 2026). Data only. Each photo is swapped only
-- while a saved page still holds the old default, so an image chosen in the
-- dashboard stays.

-- Homepage Solar Panels tab and product cards: "CurrentWave Revamping" shows
-- the full "Made For Replacement" NEW / PAST infographic, not the NEW panel alone.
UPDATE "page_contents"
SET "data" = replace(replace("data"::text,
  '/images/client/products/tab/currentwave-revamping.webp', '/images/client/products/tab/currentwave-revamping-full.webp'),
  '/images/client/products/square/currentwave-revamping.webp', '/images/client/products/square/currentwave-revamping-full.webp')::jsonb
WHERE "data"::text LIKE '%/currentwave-revamping.webp%';

-- About Us, "Project Developers & Asset Owners" (PV Revamping & Repowering):
-- the floating-solar boat photo -> the client's old-vs-new module photo.
UPDATE "page_contents"
SET "data" = regexp_replace("data"::text,
  '"image": "/images/news/news-hjt-tracker\.webp", "title": "Project Developers & Asset Owners"',
  '"image": "/images/client/about/revamping.webp", "title": "Project Developers & Asset Owners"')::jsonb
WHERE "data"::text LIKE '%"image": "/images/news/news-hjt-tracker.webp", "title": "Project Developers & Asset Owners"%';
