import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "../config/db";
import { Admin } from "../models/Admin";
import { Category } from "../models/Category";
import { Product } from "../models/Product";

const CATEGORIES = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Minimalist audio, desk gear, and everyday tech.",
  },
  {
    name: "Apparel",
    slug: "apparel",
    description: "Essential organic cotton basics and outerwear.",
  },
  {
    name: "Home & Living",
    slug: "home-living",
    description: "Ceramics, lighting, and functional objects for your space.",
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Carry goods, leather wallets, and everyday tools.",
  },
];

async function seed() {
  await connectDB();

  const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeThisPassword123!";
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  await Admin.findOneAndUpdate(
    { email: adminEmail.toLowerCase() },
    { email: adminEmail.toLowerCase(), password: hashedPassword, name: "Store Admin" },
    { upsert: true, new: true }
  );
  console.log(`Seeded admin: ${adminEmail}`);

  const categoryMap: Record<string, mongoose.Types.ObjectId> = {};
  for (const cat of CATEGORIES) {
    const doc = await Category.findOneAndUpdate(
      { slug: cat.slug },
      cat,
      { upsert: true, new: true }
    );
    categoryMap[cat.slug] = doc._id as mongoose.Types.ObjectId;
  }
  console.log(`Seeded ${CATEGORIES.length} categories`);

  const products = [
    {
      name: "Studio Wireless Headphones",
      slug: "studio-wireless-headphones",
      description:
        "Active noise-cancelling over-ear headphones with 40-hour battery life, brushed aluminum yokes, and memory foam ear cushions.",
      price: 249.0,
      stock: 18,
      images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["electronics"],
      isActive: true,
    },
    {
      name: "Mechanical Tactile Keyboard",
      slug: "mechanical-tactile-keyboard",
      description:
        "Compact 75% wireless mechanical keyboard with hot-swappable tactile switches, PBT keycaps, and anodized aluminum frame.",
      price: 159.0,
      stock: 12,
      images: [
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["electronics"],
      isActive: true,
    },
    {
      name: "Minimalist Desk Lamp",
      slug: "minimalist-desk-lamp",
      description:
        "Warm-to-cool dimmable LED architectural desk lamp with weighted matte base and USB-C power delivery.",
      price: 89.0,
      stock: 25,
      images: [
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["home-living"],
      isActive: true,
    },
    {
      name: "Heavyweight Organic Hoodie",
      slug: "heavyweight-organic-hoodie",
      description:
        "480gsm 100% organic cotton French terry hoodie with dropped shoulders and double-lined hood.",
      price: 98.0,
      stock: 30,
      images: [
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["apparel"],
      isActive: true,
    },
    {
      name: "Merino Wool Crewneck",
      slug: "merino-wool-crewneck",
      description:
        "Fine-gauge Australian merino wool sweater engineered for breathable warmth and effortless layering.",
      price: 125.0,
      stock: 14,
      images: [
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["apparel"],
      isActive: true,
    },
    {
      name: "Stoneware Pour-Over Set",
      slug: "stoneware-pour-over-set",
      description:
        "Hand-glazed matte ceramic coffee dripper and matching carafe, designed for clean thermal retention.",
      price: 64.0,
      stock: 22,
      images: [
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["home-living"],
      isActive: true,
    },
    {
      name: "Everyday Canvas Tote",
      slug: "everyday-canvas-tote",
      description:
        "18oz waxed cotton canvas tote with vegetable-tanned leather handles and a padded 16-inch laptop sleeve.",
      price: 78.0,
      stock: 20,
      images: [
        "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["accessories"],
      isActive: true,
    },
    {
      name: "Full-Grain Leather Cardholder",
      slug: "full-grain-leather-cardholder",
      description:
        "Slim 4-slot pocket cardholder crafted from Italian vegetable-tanned leather that develops a rich patina.",
      price: 48.0,
      stock: 40,
      images: [
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["accessories"],
      isActive: true,
    },
    {
      name: "Analog Field Watch",
      slug: "analog-field-watch",
      description:
        "Sapphire crystal, 38mm brushed stainless steel case, Japanese quartz movement, and quick-release nylon strap.",
      price: 185.0,
      stock: 9,
      images: [
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["accessories"],
      isActive: true,
    },
    {
      name: "Portable Bluetooth Speaker",
      slug: "portable-bluetooth-speaker",
      description:
        "IP67 waterproof portable speaker with 360-degree spatial sound and 16 hours of continuous playback.",
      price: 119.0,
      stock: 15,
      images: [
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
      ],
      category: categoryMap["electronics"],
      isActive: true,
    },
  ];

  for (const prod of products) {
    await Product.findOneAndUpdate({ slug: prod.slug }, prod, {
      upsert: true,
      new: true,
    });
  }
  console.log(`Seeded ${products.length} products`);

  await mongoose.disconnect();
  console.log("Seed complete");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
