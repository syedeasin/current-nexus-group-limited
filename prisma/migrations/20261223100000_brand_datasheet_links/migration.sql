-- Brand-page datasheet buttons pointed at /media/client-1223/...pdf, but the
-- /media route only serves images, so they 404'd. PDFs are served by the
-- download endpoint, by resource id.
UPDATE "brand_pages"
SET "content" = regexp_replace("content"::text,
      '/media/client-1223/datasheets/([a-z0-9-]+)\.pdf', '/api/downloads/client1223-en-\1', 'g')::jsonb,
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "content"::text LIKE '%/media/client-1223/datasheets/%';
