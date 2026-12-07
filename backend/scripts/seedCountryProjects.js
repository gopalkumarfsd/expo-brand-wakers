const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const CountryProject = require("../models/CountryProject");

const countryTargets = [
  { country: "usa", name: "USA", count: 120 },
  { country: "uk", name: "UK", count: 85 },
  { country: "france", name: "France", count: 65 },
  { country: "spain", name: "Spain", count: 50 },
  { country: "germany", name: "Germany", count: 95 },
  { country: "netherlands", name: "Netherlands", count: 40 },
  { country: "poland", name: "Poland", count: 35 },
  { country: "uae", name: "UAE", count: 160 },
  { country: "india", name: "India", count: 250 },
  { country: "italy", name: "Italy", count: 45 },
];

const unsplashPhotos = [
  "photo-1540575467063-178a50c2df87",
  "photo-1559223607-a43c990c692c",
  "photo-1492684223066-81342ee5ff30",
  "photo-1511578314322-379afb476865",
  "photo-1505373877841-8d25f7d46678",
  "photo-1505236858219-8359eb29e329",
  "photo-1517248135467-4c7edcad34c4",
  "photo-1519389950473-47ba0277781c",
  "photo-1517486808906-6ca8b3f04846",
  "photo-1515169067868-5387ec356754",
  "photo-1511795409834-ef04bbd61622",
  "photo-1528605248644-14dd04022da1",
  "photo-1503428593586-e225b39bddfe",
  "photo-1517457373958-b704f5d344d",
  "photo-1531058020387-3be344556be6",
  "photo-1626785774573-4b799315345d",
  "photo-1507238691740-187a5b1d37b8",
  "photo-1545235617-9465d2a55698",
  "photo-1586717791821-3f44a563fa4c",
  "photo-1558655146-d09347e92766",
  "photo-1455390582262-044cdead277a",
  "photo-1559028012-481c04fa702d",
  "photo-1541701494587-cb58502866ab",
  "photo-1547891654-e66ed7ebb968",
  "photo-1513364776144-60967b0f800f",
  "photo-1547658719-da2b51169166",
  "photo-1460925895917-afdab827c52f",
  "photo-1498050108023-c5249f4df085",
  "photo-1551288049-bebda4e38f71",
  "photo-1611162617474-5b21e879e113",
  "photo-1553877522-43269d4ea984",
  "photo-1552664730-d307ca884978",
  "photo-1467232004584-a241de8bcf5d",
  "photo-1516321318423-f06f85e504b3",
  "photo-1522542550221-31fd19575a2d",
  "photo-1523726491678-bf852e717f6a",
  "photo-1551434678-e076c223a692",
  "photo-1521737711867-e3b97375f902",
];

async function main() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing. Add it to backend/.env before seeding.");
  }

  await mongoose.connect(process.env.MONGO_URI);
  const cleanedTitles = await CountryProject.updateMany(
    { title: /^Demo Project:/ },
    { $set: { title: "", altText: "Completed project image" } },
  );
  if (cleanedTitles.modifiedCount) {
    console.log(`Removed demo captions from ${cleanedTitles.modifiedCount} existing project(s).`);
  }

  let added = 0;

  for (const [countryIndex, { country, name, count: targetCount }] of countryTargets.entries()) {
    const publishedCount = await CountryProject.countDocuments({
      country,
      isPublished: true,
    });
    const remaining = Math.max(0, targetCount - publishedCount);

    if (!remaining) {
      console.log(`${name}: already has ${publishedCount} published projects; skipped.`);
      continue;
    }

    const lastProject = await CountryProject.findOne({ country })
      .sort({ displayOrder: -1 })
      .select("displayOrder")
      .lean();
    const startOrder = (lastProject?.displayOrder ?? -1) + 1;
    const records = Array.from({ length: remaining }, (_, offset) => {
      const index = publishedCount + offset;
      const photo = unsplashPhotos[(index + countryIndex * 7) % unsplashPhotos.length];

      return {
        country,
        imageUrl: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1400&q=85&seed=${country}-${index + 1}`,
        title: "",
        altText: `${name} completed project image`,
        displayOrder: startOrder + offset,
        isPublished: true,
      };
    });

    await CountryProject.insertMany(records);
    added += records.length;
    console.log(`${name}: added ${records.length} Unsplash demo project(s) (target ${targetCount}).`);
  }

  console.log(`Country project seed complete. Added ${added} demo project(s).`);
}

main()
  .catch((error) => {
    console.error("Country project seed failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
