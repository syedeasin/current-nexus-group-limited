/**
 * Launch SEO copy (client sheet "SEO_GEO_Launch_Data_Entry_Form", Dec 2026):
 * English <title>, meta description and keywords per public path.
 * Applied on top of the page defaults by launchMetadata() in lib/seo.ts;
 * other locales keep their own copy. Brand pages and news posts keep theirs
 * in the database (Dashboard), set by migration 20261223090000_client_1223_launch.
 */
export interface LaunchSeo {
  title: string;
  description: string;
  keywords: string;
}

export const LAUNCH_SEO: Record<string, LaunchSeo> = {
  "/": {
    title: "Solar Modules & Battery Storage Supplier | CNX Energy",
    description: "CNX Energy supplies solar modules, inverters and battery storage for EPCs and distributors. Share your equipment list, project location and delivery window.",
    keywords: "solar and battery storage supplier, CNX Energy, CurrentNexus, PV and BESS procurement",
  },
  "/about/why-choose-cnx": {
    title: "About CNX Energy and CurrentNexus",
    description: "Learn how CNX Energy coordinates solar module manufacturing, private labeling and multi-brand PV and battery procurement for distributors and project teams.",
    keywords: "about CNX Energy, CurrentNexus Group, solar manufacturing partner, PV supply chain partner",
  },
  "/manufacturing/solar-panels": {
    title: "CurrentWave Solar Panels and Custom PV Modules | CNX Energy",
    description: "Compare BC, HJT and TOPCon solar panels. Explore private-label manufacturing or replacement modules and request a datasheet or quote from CNX Energy.",
    keywords: "solar panel manufacturer, CurrentWave solar panels, PV module supplier, custom solar modules",
  },
  "/manufacturing/solar-panels/bc": {
    title: "Back-Contact Solar Panels and All-Black Modules | CNX Energy",
    description: "Compare 485–495 W all-black and 645–670 W bifacial BC solar panels. Ask CNX Energy for a finish sample, dimensions and a model-specific quotation.",
    keywords: "BC solar panels, back contact solar modules, all-black solar panels, bifacial BC modules",
  },
  "/manufacturing/solar-panels/hjt": {
    title: "HJT Solar Panels and Bifacial Modules | CNX Energy",
    description: "Compare half-cell and 0BB HJT modules for rooftop and utility projects. Request CNX datasheets for the 530–565 W rooftop or 730–765 W utility format.",
    keywords: "HJT solar panels, heterojunction solar modules, bifacial HJT module, 0BB HJT modules",
  },
  "/manufacturing/solar-panels/topcon": {
    title: "N-Type TOPCon Panels for Roofs and Solar Farms | CNX Energy",
    description: "Compare 450–470 W to 720–750 W TOPCon module formats, glass options and frame finishes. Send your layout and quantity for a CNX Energy quote.",
    keywords: "TOPCon solar panels, n-type TOPCon modules, commercial rooftop PV modules, utility TOPCon panels",
  },
  "/manufacturing/solar-panels/odm": {
    title: "ODM and Private Label Solar Panel Manufacturing | CNX Energy",
    description: "Build a branded module range with CNX Energy. Define the platform, packaging, target market and order volume to request a sample and documentation review.",
    keywords: "ODM solar panel manufacturer, private label solar modules, custom PV modules, vertical solar panels",
  },
  "/manufacturing/solar-panels/revamping": {
    title: "Solar Panel Replacement and PV Revamping | CNX Energy",
    description: "Need a replacement for a discontinued solar panel? Send the old datasheet, mounting details and inverter model to CNX for a compatibility review.",
    keywords: "solar panel replacement, PV revamping, discontinued solar modules, custom size replacement solar panels",
  },
  "/tier-1-brands": {
    // Sheet row B00, narrowed to the brands published for launch (Tongwei, HiTHIUM).
    title: "Solar Panel and Battery Storage Brands | CNX Energy",
    description: "Compare Tongwei solar modules and HiTHIUM battery storage through CNX Energy. Send a model list and destination to check sourcing options, documents and delivery.",
    keywords: "solar panel brands, BESS brands, Tongwei solar modules, HiTHIUM battery storage, multi-brand solar procurement",
  },
  "/solutions-projects/solutions": {
    title: "Solar and Battery Solutions by Application | CNX Energy",
    description: "Compare residential, commercial, utility and virtual power plant sourcing needs. Ask CNX to review PV modules, inverters and storage for your application.",
    keywords: "solar energy solutions, solar plus storage solutions, PV and BESS solutions, integrated solar procurement",
  },
  "/solutions-projects/solutions/residential-solar-solutions": {
    title: "Residential Solar and Home Battery Solutions | CNX Energy",
    description: "Source rooftop solar panels, inverters and home batteries for residential projects. Tell CNX your roof limits, system size and backup requirements.",
    keywords: "residential solar solutions, rooftop solar panels, home battery storage, residential PV systems",
  },
  "/solutions-projects/solutions/commercial-and-industrial": {
    title: "Commercial Solar and Battery Storage Solutions | CNX Energy",
    description: "Plan rooftop PV and battery procurement for factories and commercial sites. Send CNX your load profile, peak demand and storage objective for review.",
    keywords: "commercial solar solutions, C&I solar and storage, industrial rooftop solar, commercial battery storage",
  },
  "/solutions-projects/solutions/utilities": {
    title: "Utility-Scale Solar Module Procurement | CNX Energy",
    description: "Source modules for solar farms and utility tenders. Share MWp volume, tracker limits, technical specifications and delivery phases with CNX Energy.",
    keywords: "utility scale solar solutions, utility PV module procurement, solar farm supplier, tracker compatible solar panels",
  },
  "/solutions-projects/solutions/virtual-power-plant": {
    title: "Virtual Power Plant Equipment | CNX Energy",
    description: "Source solar and battery equipment for virtual power plants. Share fleet size, dispatch needs and aggregator interfaces with CNX for a product review.",
    keywords: "virtual power plant solutions, VPP equipment, distributed energy resources, VPP battery storage",
  },
  "/solutions-projects/solutions/supply-chain-financing": {
    title: "PV and BESS Supply Chain Financing Support | CNX Energy",
    description: "Discuss equipment orders, payment milestones and deliveries with CNX. Any financing options depend on the buyer, market and provider approval.",
    keywords: "solar supply chain financing, PV procurement payment terms, BESS procurement, equipment order financing",
  },
  "/solutions-projects/renewable-projects": {
    title: "Renewable Energy Project Equipment Supply | CNX Energy",
    description: "Compare grid-tied and off-grid solar procurement needs. Share your project location, capacity and equipment list for a CNX supply review.",
    keywords: "renewable energy projects, solar project equipment supplier, PV project procurement, EPC solar supply",
  },
  "/solutions-projects/renewable-projects/grid-tie": {
    title: "Grid-Tied Solar Project Equipment Supply | CNX Energy",
    description: "Source PV modules, inverters and storage for grid-connected plants. Send your BOQ, connection requirements and delivery schedule for a CNX quote.",
    keywords: "grid-tied solar projects, grid connected solar equipment, on-grid PV procurement, grid-tied inverter supplier",
  },
  "/solutions-projects/renewable-projects/offgrid": {
    title: "Off-Grid Solar and Battery Project Supply | CNX Energy",
    description: "Plan equipment sourcing for remote sites and microgrids. Share daily load, peak demand, autonomy and generator details for a CNX project review.",
    keywords: "off-grid solar projects, remote solar solutions, off grid BESS, solar microgrid equipment",
  },
  "/solutions-projects/renewable-projects/project-financing": {
    title: "Solar Project Finance and Procurement | CNX Energy",
    description: "Align funding milestones with solar and storage procurement. Discuss project stage and delivery needs with CNX. Financing requires provider approval.",
    keywords: "renewable energy project financing, solar project financing, project procurement milestones, battery storage project planning",
  },
  "/service/downloads": {
    title: "Solar Panel Datasheets and Technical Downloads | CNX Energy",
    description: "Find CurrentWave BC, HJT and TOPCon datasheets by model. Compare power ranges, module dimensions and glass options or ask CNX for the right document.",
    keywords: "solar panel datasheet download, PV module specification sheet, HJT datasheet, TOPCon datasheet",
  },
  "/news": {
    title: "Solar and Battery Storage News and Guides | CNX Energy",
    description: "Read CNX Energy guides on HJT, TOPCon, BC, battery systems and private-label procurement. Compare technology choices for your next solar project.",
    keywords: "solar energy industry news, solar technology guide, battery storage insights, PV procurement analysis",
  },
  "/contact": {
    title: "Contact CNX Energy for a Solar or BESS Quote",
    description: "Request a quote for modules, inverters or battery storage. Include the product, quantity, destination and delivery window so CNX can review your request.",
    keywords: "contact CNX Energy, solar panel quote, BESS inquiry, PV module RFQ",
  },
  "/privacy-policy": {
    title: "Privacy Policy | CNX Energy",
    description: "Read how CNX handles personal information from website visits and inquiries, including data use, sharing, retention and ways to contact the team.",
    keywords: "CNX privacy policy, website inquiry data, privacy contact",
  },
  "/cookie-policy": {
    title: "Cookie Policy | CNX Energy",
    description: "Review the types of cookies used on the CNX Energy website, their purposes and the options available for managing cookie preferences.",
    keywords: "CNX cookie policy, website cookies, cookie preferences",
  },
  "/terms": {
    title: "Website Terms of Use | CNX Energy",
    description: "Read the CNX Energy website terms covering product information, quotations, third-party brands, intellectual property and permitted use of site content.",
    keywords: "CNX terms of use, website terms, product information and quotations",
  },
};
