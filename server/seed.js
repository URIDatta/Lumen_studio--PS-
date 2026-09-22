import "dotenv/config";
import mongoose from "mongoose";
import Photo from "./models/Photo.js";
import Service from "./models/Service.js";

const img = (id, w, h) => `https://picsum.photos/id/${id}/${w}/${h}`;

const photos = [
  ["Quiet Confidence", "portraits", 1011, false], ["First Light", "weddings", 1025, true],
  ["Backstage, Act II", "events", 1036, false], ["Marble & Linen", "product", 1040, false],
  ["Sunset Vows", "prewed", 1043, false], ["The Atelier", "commercial", 1050, true],
  ["Charcoal Study", "portraits", 1062, false], ["Candlelit Hall", "weddings", 1074, false],
  ["Harbour Morning", "prewed", 1080, false], ["Hero Shot", "product", 1084, true],
  ["Summit Keynote", "events", 1096, false], ["The Cafe Series", "commercial", 1103, false],
];

const services = [
  { name: "Portraits", slug: "portraits", price: "₹12,000", per: "from · 90 min session",
    description: "Editorial-grade individual and family portraiture with guided posing and studio light.",
    image: img(64, 800, 400), features: ["2 looks / outfits", "20 retouched images", "Print-ready masters", "Optional hair & makeup"],
    packages: [["Essential", "90 min · 1 look · 15 images", "₹12,000"], ["Signature", "2 hrs · 2 looks · 30 images", "₹18,500"], ["Editorial", "3 hrs · full creative team", "₹32,000"]] },
  { name: "Weddings", slug: "weddings", price: "₹1,85,000", per: "from · full day",
    description: "Full-day documentary coverage of your ceremony, rituals, and celebration — unobtrusive and cinematic.",
    image: img(21, 800, 400), features: ["2 lead photographers", "400+ edited images", "Same-day teaser set", "Premium wedding album"],
    packages: [["Ceremony", "Half day · 1 photographer", "₹1,10,000"], ["Classic", "Full day · 2 photographers", "₹1,85,000"], ["Cinematic", "2 days · photo + film", "₹3,20,000"]] },
  { name: "Events", slug: "events", price: "₹28,000", per: "from · 4 hours",
    description: "Conferences, launches, and cultural events covered with a keen editorial eye.",
    image: img(151, 800, 400), features: ["1–2 photographers", "100+ edited images", "48-hour delivery", "Online gallery"],
    packages: [["Compact", "2 hrs · 40 images", "₹18,000"], ["Standard", "4 hrs · 100 images", "₹28,000"], ["Full Coverage", "8 hrs · 200 images", "₹45,000"]] },
  { name: "Commercial", slug: "commercial", price: "₹45,000", per: "from · per project",
    description: "Brand, interior, and hospitality photography built for campaigns and the web.",
    image: img(180, 800, 400), features: ["Art direction included", "Usage licensing", "On-location shoot", "Retouch included"],
    packages: [["Starter", "Half-day · 1 location", "₹45,000"], ["Campaign", "2 days · full licensing", "₹95,000"], ["Retainer", "Monthly · as needed", "Custom"]] },
  { name: "Product Photography", slug: "product", price: "₹9,500", per: "from · 10 products",
    description: "E-commerce and catalogue imagery on seamless backdrops or styled sets.",
    image: img(26, 800, 400), features: ["White-background masters", "Styled set options", "24–72h delivery", "Marketplace-ready crops"],
    packages: [["Catalogue", "10 products · white bg", "₹9,500"], ["Commerce", "25 products · styled", "₹21,000"], ["Luxury", "Hero shots · set design", "₹38,000"]] },
  { name: "Pre-Wedding", slug: "prewed", price: "₹32,000", per: "from · half day",
    description: "Cinematic couple stories shot on location at golden hour.",
    image: img(292, 800, 400), features: ["2 locations", "60+ edited images", "Short cinematic reel", "Outfit consult"],
    packages: [["Golden Hour", "3 hrs · 1 location", "₹32,000"], ["Weekender", "Half day · 2 locations", "₹52,000"], ["Destination", "Full day · travel included", "₹95,000"]] },
];

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/lumen-studio";
await mongoose.connect(uri);
await Photo.deleteMany({});
await Service.deleteMany({});
await Photo.insertMany(photos.map(([t, c, id, tall]) => ({ title: t, category: c, tall, image: img(id, 900, tall ? 900 : 600) })));
await Service.insertMany(services.map(({ name, slug, price, per, description, image, features, packages }) => ({
  name, slug, price, per, description, image, features,
  packages: packages.map(([n, d, p]) => ({ name: n, detail: d, price: p })),
})));
console.log(`✦ Seeded ${photos.length} photos, ${services.length} services`);
await mongoose.disconnect();