const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const GalleryImage = require("../models/GalleryImage");

const services = [
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "custom-stand-design", title: "Custom Stand Design", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "double-decker-stand-design", title: "Double Decker Stand Design", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "country-pavilion-stand-design", title: "Country Pavilion Stand Design", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "modular-stand-design", title: "Modular Stand Design", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "3d-design-visualisation", title: "3D Design & Visualisation", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "stand-fabrication-construction", title: "Stand Fabrication & Construction", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "lighting-furniture-solutions", title: "Lighting & Furniture Solutions", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "av-digital-display-integration", title: "AV & Digital Display Integration", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "stall-installation-dismantling", title: "Stall Installation & Dismantling", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "logistics-on-site-coordination", title: "Logistics & On-Site Coordination", group: "exhibition" },
  { category: "Exhibition Stand Design & Fabrication", serviceKey: "project-management", title: "Project Management", group: "exhibition" },
  { category: "Graphic Design & Brand Identity", serviceKey: "logo-design", title: "Logo Design", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "brand-identity-design", title: "Brand Identity Design", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "marketing-collateral", title: "Marketing Collateral", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "social-media-creatives", title: "Social Media Creatives", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "presentation-design", title: "Presentation Design", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "packaging-design", title: "Packaging Design", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "print-design", title: "Print Design", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "digital-ads-design", title: "Digital Ads Design", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "infographics-visual-content", title: "Infographics & Visual Content", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "exhibition-collateral", title: "Exhibition Collateral", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "brand-guidelines", title: "Brand Guidelines", group: "graphic" },
  { category: "Graphic Design & Brand Identity", serviceKey: "templates-design-systems", title: "Templates & Design Systems", group: "graphic" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "website-design-development", title: "Website Design & Development", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "social-media-strategy-management", title: "Social Media Strategy & Management", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "content-creation-static-video", title: "Content Creation (Static & Video)", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "digital-branding-strategy", title: "Digital Branding Strategy", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "ui-ux-design", title: "UI/UX Design", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "seo-search-engine-optimization", title: "SEO (Search Engine Optimization)", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "paid-advertising-meta-google-ads", title: "Paid Advertising (Meta & Google Ads)", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "email-marketing-automation", title: "Email Marketing & Automation", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "landing-page-design", title: "Landing Page Design", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "analytics-reporting", title: "Analytics & Reporting", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "online-reputation-management", title: "Online Reputation Management", group: "digital" },
  { category: "Web, Social Media & Digital Branding", serviceKey: "digital-consultation-strategy", title: "Digital Consultation & Strategy", group: "digital" },
];

const imagePools = {
  "exhibition": [
    "photo-1540575467063-178a50c2df87",
    "photo-1559223607-a43c990c692c",
    "photo-1492684223066-81342ee5ff30",
    "photo-1511578314322-379afb476865",
    "photo-1505373877841-8d25f7d46678",
    "photo-1505236858219-8359eb29e329",
    "photo-1497366754035-f200968a6e72",
    "photo-1517248135467-4c7edcad34c4",
    "photo-1497366811353-6870744d04b2",
    "photo-1519389950473-47ba0277781c",
    "photo-1497366216548-37526070297c",
    "photo-1505236858219-8359eb29e329",
    "photo-1517486808906-6ca8b3f04846",
    "photo-1515169067868-5387ec356754",
    "photo-1511795409834-ef04bbd61622",
    "photo-1511578314322-379afb476865",
    "photo-1505373877841-8d25f7d46678",
    "photo-1492684223066-81342ee5ff30",
    "photo-1540575467063-178a50c2df87",
    "photo-1559223607-a43c990c692c",
    "photo-1528605248644-14dd04022da1",
    "photo-1503428593586-e225b39bddfe",
    "photo-1517457373958-b704f5d344d",
    "photo-1531058020387-3be344556be6",
    "photo-1527529482837-4698179dc6ce"
  ],
  "graphic": [
    "photo-1626785774573-4b799315345d",
    "photo-1507238691740-187a5b1d37b8",
    "photo-1545235617-9465d2a55698",
    "photo-1586717791821-3f44a563fa4c",
    "photo-1558655146-d09347e92766",
    "photo-1455390582262-044cdead277a",
    "photo-1501504905252-473c47e087f8",
    "photo-1559028012-481c04fa702d",
    "photo-1541701494587-cb58502866ab",
    "photo-1547891654-e66ed7ebb968",
    "photo-1513364776144-60967b0f800f",
    "photo-1452860606245-08befc0ff44b",
    "photo-1541961017774-22349e4a1262",
    "photo-1513475382585-d06e58bcb0e0",
    "photo-1515879218367-8466d910aaa4",
    "photo-1626785774573-4b799315345d",
    "photo-1558655146-d09347e92766",
    "photo-1545235617-9465d2a55698",
    "photo-1586717791821-3f44a563fa4c",
    "photo-1507238691740-187a5b1d37b8", "photo-1531058020387-3be344556be6", "photo-1513364776144-60967b0f800f", "photo-1494438639946-1ebd1d20bf85", "photo-1513542789411-b6a5d4f31634"
  ],
  "digital": [
    "photo-1547658719-da2b51169166",
    "photo-1460925895917-afdab827c52f",
    "photo-1498050108023-c5249f4df085",
    "photo-1551288049-bebda4e38f71",
    "photo-1611162617474-5b21e879e113",
    "photo-1553877522-43269d4ea984",
    "photo-1519389950473-47ba0277781c",
    "photo-1552664730-d307ca884978",
    "photo-1467232004584-a241de8bcf5d",
    "photo-1559028012-481c04fa702d",
    "photo-1516321318423-f06f85e504b3",
    "photo-1461749280684-dccba630e2f6",
    "photo-1498050108023-c5249f4df085",
    "photo-1551288049-bebda4e38f71",
    "photo-1547658719-da2b51169166",
    "photo-1611162617474-5b21e879e113",
    "photo-1460925895917-afdab827c52f",
    "photo-1553877522-43269d4ea984",
    "photo-1519389950473-47ba0277781c",
    "photo-1552664730-d307ca884978", "photo-1522542550221-31fd19575a2d", "photo-1559028006-448665bd7c7f", "photo-1523726491678-bf852e717f6a", "photo-1551434678-e076c223a692", "photo-1516321318423-f06f85e504b3", "photo-1498050108023-c5249f4df085", "photo-1521737711867-e3b97375f902"
  ]
};

async function main() {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is missing. Add it to backend/.env before seeding.");
  await mongoose.connect(process.env.MONGO_URI);
  let added = 0;
  for (const service of services) {
    const count = await GalleryImage.countDocuments({ category: service.category, serviceKey: service.serviceKey });
    if (count >= 15) { console.log(`Skipping ${service.title}: ${count} images already exist.`); continue; }
    const pool = [...new Set(imagePools[service.group])];
    const records = [];
    for (let i = count; i < 15; i += 1) {
      const url = `https://images.unsplash.com/${pool[(i + (services.indexOf(service) % 5)) % pool.length]}?auto=format&fit=crop&w=1400&q=85`;
      const title = `${service.title} portfolio concept ${i + 1}`;
      const duplicate = await GalleryImage.findOne({ category: service.category, serviceKey: service.serviceKey, imageUrl: url });
      if (!duplicate) records.push({ category: service.category, serviceKey: service.serviceKey, imageUrl: url, title, altText: title, displayOrder: i, isPublished: true });
    }
    if (records.length) { await GalleryImage.insertMany(records); added += records.length; }
    console.log(`${service.title}: seeded ${records.length} image(s).`);
  }
  console.log(`Gallery seed complete. Added ${added} demo images across ${services.length} individual services.`);
}
main().catch((error) => { console.error("Gallery seed failed:", error.message); process.exitCode = 1; }).finally(async () => { await mongoose.disconnect(); });
