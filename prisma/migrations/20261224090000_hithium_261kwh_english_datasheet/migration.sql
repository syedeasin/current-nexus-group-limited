-- HiTHIUM ESS Cabinet 125 kW / 261 kWh: the client sent the English (EU)
-- datasheet, V1.3, to replace the Chinese one. The rows keep their ids, so
-- the brand-page button (/api/downloads/client1223-en-...-cn) still resolves.
UPDATE "download_resources"
SET "title" = CASE "locale"
      WHEN 'EN'::"Locale" THEN 'HiTHIUM ESS Cabinet 125 kW / 261 kWh Datasheet (EU)'
      ELSE 'HiTHIUM ESS Cabinet 125 kW / 261 kWh (EU) – Fiche technique'
    END,
    "slug" = 'hithium-ess-cabinet-125kw-261kwh-eu-datasheet',
    "description" = 'HiTHIUM liquid-cooled C&I energy storage cabinet, 125 kW / 261 kWh, with 314 Ah LFP cells, built-in PCS, BMS, EMS and aerosol fire suppression (EU edition, IP55).',
    "fileUrl" = '/media/client-1223/datasheets/hithium-ess-cabinet-125kw-261kwh-eu.pdf',
    "fileKey" = 'uploads/client-1223/datasheets/hithium-ess-cabinet-125kw-261kwh-eu.pdf',
    "fileName" = 'hithium-ess-cabinet-125kw-261kwh-eu.pdf',
    "fileSize" = 247128,
    "tags" = ARRAY['hithium', 'hithium-ess-cabinet-125kw-261kwh-eu', 'datasheet'],
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "id" IN ('client1223-en-hithium-ess-cabinet-125kw-261kwh-cn', 'client1223-fr-hithium-ess-cabinet-125kw-261kwh-cn');
