import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,

  // User profile extension (linked to auth user)
  profiles: defineTable({
    userId: v.id("users"),
    name: v.string(),
    plan: v.union(v.literal("free"), v.literal("business"), v.literal("pro")),
    trialEndsAt: v.optional(v.number()),
    stripeCustomerId: v.optional(v.string()),
    stripeSubId: v.optional(v.string()),
  }).index("by_user", ["userId"]),

  // Stores (each user can have one store)
  stores: defineTable({
    userId: v.id("users"),
    slug: v.string(), // unique subdomain: storename.webzy.io
    name: v.string(),
    tagline: v.optional(v.string()),
    description: v.optional(v.string()),
    businessType: v.string(), // "phone_shop", "bookstore", etc.
    logoUrl: v.optional(v.string()),
    bannerUrl: v.optional(v.string()),
    city: v.optional(v.string()),
    address: v.optional(v.string()),
    phone: v.optional(v.string()),
    whatsapp: v.optional(v.string()),
    telegram: v.optional(v.string()),
    instagram: v.optional(v.string()),
    primaryColor: v.string(),
    fontPair: v.string(),
    customDomain: v.optional(v.string()),
    published: v.boolean(),
    // Business hours as JSON string
    businessHours: v.optional(v.string()),
    // Sections config as JSON string
    sectionsConfig: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_slug", ["slug"]),

  // Products
  products: defineTable({
    storeId: v.id("stores"),
    name: v.string(),
    description: v.optional(v.string()),
    price: v.number(),
    currency: v.string(),
    imageUrls: v.array(v.string()),
    category: v.optional(v.string()),
    inStock: v.boolean(),
    featured: v.boolean(),
    sortOrder: v.number(),
    views: v.number(),
  })
    .index("by_store", ["storeId"])
    .index("by_store_and_category", ["storeId", "category"]),

  // Orders
  orders: defineTable({
    storeId: v.id("stores"),
    productId: v.optional(v.id("products")),
    customerName: v.optional(v.string()),
    customerPhone: v.optional(v.string()),
    message: v.optional(v.string()),
    status: v.union(
      v.literal("new"),
      v.literal("seen"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    channel: v.string(), // "whatsapp" | "telegram"
  }).index("by_store", ["storeId"]),

  // Analytics
  analytics: defineTable({
    storeId: v.id("stores"),
    date: v.string(), // ISO date string YYYY-MM-DD
    pageViews: v.number(),
    productClicks: v.number(),
    orderClicks: v.number(),
  })
    .index("by_store", ["storeId"])
    .index("by_store_and_date", ["storeId", "date"]),
});
