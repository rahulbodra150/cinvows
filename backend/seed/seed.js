import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Project from "../src/models/Project.js";
import Service from "../src/models/Service.js";
import PricingPlan from "../src/models/PricingPlan.js";
import Testimonial from "../src/models/Testimonial.js";
import User from "../src/models/User.js";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/cinevows";

const projects = [
  {
    clientNames: "Sarah & Michael", category: "Weddings", location: "Tuscany, Italy",
    coverImage: "https://images.unsplash.com/photo-1625415002553-f23e2d1c05a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1625415002553-f23e2d1c05a8?q=80&w=1080",
      "https://images.unsplash.com/photo-1769500810743-5e5dd4fd5848?q=80&w=1080",
      "https://images.unsplash.com/photo-1766113482635-832ecc8ce8fa?q=80&w=1080",
      "https://images.unsplash.com/photo-1584126467121-0db1e6bb47a7?q=80&w=1080",
      "https://images.unsplash.com/photo-1555475809-0cc59e0f1a6c?q=80&w=1080",
      "https://images.unsplash.com/photo-1664312696723-173130983e27?q=80&w=1080",
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true, order: 1,
  },
  {
    clientNames: "Priya & Rahul", category: "Weddings", location: "Udaipur, India",
    coverImage: "https://images.unsplash.com/photo-1743684821666-05b9c5046937?q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1743684821666-05b9c5046937?q=80&w=1080",
      "https://images.unsplash.com/photo-1764380747302-db8de46be9b4?q=80&w=1080",
      "https://images.unsplash.com/photo-1613067532743-33c628bc7e1d?q=80&w=1080",
      "https://images.unsplash.com/photo-1761120789207-c08a10afb864?q=80&w=1080",
      "https://images.unsplash.com/photo-1710587384936-b6d796c0eb58?q=80&w=1080",
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true, order: 2,
  },
  {
    clientNames: "Emma & James", category: "Weddings", location: "Malibu, California",
    coverImage: "https://images.unsplash.com/photo-1629942878547-cfd0c89b54d8?q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1629942878547-cfd0c89b54d8?q=80&w=1080",
      "https://images.unsplash.com/photo-1614566975254-ac5d72b15afc?q=80&w=1080",
      "https://images.unsplash.com/photo-1686139796338-57acdc0ba68f?q=80&w=1080",
      "https://images.unsplash.com/photo-1672640770474-e1d8a28fd0d2?q=80&w=1080",
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true, order: 3,
  },
  {
    clientNames: "Ava & Lucas", category: "Weddings", location: "Napa Valley, California",
    coverImage: "https://images.unsplash.com/photo-1773010981850-8ca90569c669?q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1773010981850-8ca90569c669?q=80&w=1080",
      "https://images.unsplash.com/photo-1762216444731-802dcf3da009?q=80&w=1080",
      "https://images.unsplash.com/photo-1716285275216-0b87ae46c067?q=80&w=1080",
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true, order: 4,
  },
  {
    clientNames: "Sophia & Liam", category: "Pre Wedding", location: "Santorini, Greece",
    coverImage: "https://images.unsplash.com/photo-1710587384936-b6d796c0eb58?q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1710587384936-b6d796c0eb58?q=80&w=1080",
      "https://images.unsplash.com/photo-1716285275216-0b87ae46c067?q=80&w=1080",
      "https://images.unsplash.com/photo-1672640770474-e1d8a28fd0d2?q=80&w=1080",
    ],
    weddingTeaserUrl: null, weddingFilmUrl: null, hasWeddingFilm: false, order: 5,
  },
  {
    clientNames: "Wedding Highlights", category: "Cinematic Films", location: "Various Locations",
    coverImage: "https://images.unsplash.com/photo-1686139796338-57acdc0ba68f?q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1686139796338-57acdc0ba68f?q=80&w=1080",
      "https://images.unsplash.com/photo-1614566975254-ac5d72b15afc?q=80&w=1080",
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true, order: 6,
  },
];

const services = [
  { title: "Wedding Photography", description: "Capture every beautiful moment of your special day with stunning, high-quality photography.", icon: "Camera", price: "Starting at ₹20,000", order: 1 },
  { title: "Pre Wedding Shoot", description: "Romantic and creative pre-wedding photoshoots at stunning locations to tell your love story.", icon: "Heart", price: "Starting at ₹15,000", order: 2 },
  { title: "Wedding Cinematic Film", description: "Professional cinematic films that bring your wedding memories to life with emotion and artistry.", icon: "Film", price: "Starting at ₹35,000", order: 3 },
  { title: "Commercial Shoot", description: "High-end commercial photography for brands, products, and corporate events.", icon: "Building2", price: "Starting at ₹25,000", order: 4 },
  { title: "Event Coverage", description: "Complete coverage of any event, from birthdays to corporate gatherings.", icon: "Calendar", price: "Starting at ₹12,000", order: 5 },
  { title: "Drone Videography", description: "Stunning aerial shots and perspectives with professional drone cinematography.", icon: "Plane", price: "Starting at ₹18,000", order: 6 },
];

const pricingPlans = [
  { name: "Basic Wedding Package", price: "₹25,000", description: "Perfect for intimate weddings", features: ["1 Day Coverage", "200 Edited Photos", "Highlight Video (3-5 mins)", "Online Gallery", "Digital Downloads"], popular: false, order: 1 },
  { name: "Premium Wedding Package", price: "₹60,000", description: "Most popular choice for weddings", features: ["2 Day Coverage", "500 Edited Photos", "Cinematic Wedding Film (15-20 mins)", "Drone Shots", "Online Gallery", "Digital Downloads", "Photo Album (30 pages)"], popular: true, order: 2 },
  { name: "Luxury Wedding Package", price: "₹1,20,000", description: "Complete coverage for grand weddings", features: ["Full Wedding Coverage (3-4 Days)", "1000+ Edited Photos", "Cinematic Wedding Film (30+ mins)", "Pre Wedding Shoot Included", "Drone Shots", "Online Gallery", "Digital Downloads", "Premium Photo Album (50 pages)", "Video Album", "Same Day Edit"], popular: false, order: 3 },
];

const testimonials = [
  { name: "Priya & Rahul", role: "Wedding Couple", image: "https://i.pravatar.cc/150?img=5", rating: 5, text: "Rahul captured our wedding beautifully. Every moment feels alive in the photos. His cinematic approach made our wedding film look like a movie. Highly recommended!" },
  { name: "Anjali Sharma", role: "Bride", image: "https://i.pravatar.cc/150?img=9", rating: 5, text: "The pre-wedding shoot was amazing! He made us feel so comfortable and the locations he chose were stunning. The photos turned out better than we could have imagined." },
  { name: "Vikram & Neha", role: "Wedding Couple", image: "https://i.pravatar.cc/150?img=12", rating: 5, text: "Professional, creative, and attentive to detail. Our wedding album is a treasure we'll cherish forever. The drone shots were absolutely breathtaking!" },
  { name: "Kavita Patel", role: "Mother of Bride", image: "https://i.pravatar.cc/150?img=20", rating: 5, text: "He captured all the emotions and candid moments perfectly. Even the smallest details were photographed beautifully. Worth every penny!" },
  { name: "Arjun & Meera", role: "Wedding Couple", image: "https://i.pravatar.cc/150?img=15", rating: 5, text: "The cinematic wedding film brought tears to our eyes. It's like reliving our special day. His storytelling through visuals is exceptional." },
  { name: "Sandeep Kumar", role: "Groom", image: "https://i.pravatar.cc/150?img=33", rating: 5, text: "From the engagement to the reception, every event was captured perfectly. The team was professional, punctual, and delivered beyond expectations." },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    await Promise.all([
      Project.deleteMany({}), Service.deleteMany({}),
      PricingPlan.deleteMany({}), Testimonial.deleteMany({}),
    ]);
    console.log("Cleared existing data");

    await Project.insertMany(projects);
    console.log(`Seeded ${projects.length} projects`);
    await Service.insertMany(services);
    console.log(`Seeded ${services.length} services`);
    await PricingPlan.insertMany(pricingPlans);
    console.log(`Seeded ${pricingPlans.length} pricing plans`);
    await Testimonial.insertMany(testimonials);
    console.log(`Seeded ${testimonials.length} testimonials`);

    // Create default admin user with hashed password
    const hashedPassword = await bcrypt.hash("admin123", 12);
    await User.findOneAndUpdate(
      { email: "admin@cinevows.com" },
      { email: "admin@cinevows.com", password: hashedPassword, name: "Admin", role: "admin" },
      { upsert: true }
    );
    console.log("Created admin user → admin@cinevows.com / admin123");

    console.log("\n✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

seed();
