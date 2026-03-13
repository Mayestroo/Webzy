import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get current user's store
export const getMyStore = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const store = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    return store;
  },
});

// Get store by slug (public - for published stores)
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    // Only return published stores (or allow preview)
    if (!store || !store.published) return null;

    return store;
  },
});

// Get store by slug for preview (owner only)
export const getBySlugForPreview = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (!store) return null;
    
    // Allow if published OR if owner
    if (store.published || (userId && store.userId === userId)) {
      return store;
    }

    return null;
  },
});

// Check if slug is available
export const checkSlugAvailable = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    return !existing;
  },
});

// Create a new store
export const create = mutation({
  args: {
    slug: v.string(),
    name: v.string(),
    tagline: v.optional(v.string()),
    businessType: v.string(),
    city: v.optional(v.string()),
    address: v.optional(v.string()),
    whatsapp: v.optional(v.string()),
    telegram: v.optional(v.string()),
    instagram: v.optional(v.string()),
    primaryColor: v.string(),
    fontPair: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to create a store");

    // Check if user already has a store
    const existing = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (existing) throw new Error("You already have a store");

    // Check slug availability
    const slugTaken = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (slugTaken) throw new Error("This subdomain is already taken");

    const storeId = await ctx.db.insert("stores", {
      userId,
      slug: args.slug,
      name: args.name,
      tagline: args.tagline,
      businessType: args.businessType,
      city: args.city,
      address: args.address,
      whatsapp: args.whatsapp,
      telegram: args.telegram,
      instagram: args.instagram,
      primaryColor: args.primaryColor,
      fontPair: args.fontPair,
      published: false,
    });

    return storeId;
  },
});

// Update store
export const update = mutation({
  args: {
    storeId: v.id("stores"),
    name: v.optional(v.string()),
    tagline: v.optional(v.string()),
    description: v.optional(v.string()),
    logoUrl: v.optional(v.string()),
    bannerUrl: v.optional(v.string()),
    city: v.optional(v.string()),
    address: v.optional(v.string()),
    phone: v.optional(v.string()),
    whatsapp: v.optional(v.string()),
    telegram: v.optional(v.string()),
    instagram: v.optional(v.string()),
    primaryColor: v.optional(v.string()),
    fontPair: v.optional(v.string()),
    businessHours: v.optional(v.string()),
    sectionsConfig: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const store = await ctx.db.get(args.storeId);
    if (!store || store.userId !== userId) {
      throw new Error("Store not found");
    }

    const { storeId, ...updates } = args;
    // Filter out undefined values
    const filteredUpdates: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(updates)) {
      if (value !== undefined) {
        filteredUpdates[key] = value;
      }
    }

    await ctx.db.patch(storeId, filteredUpdates);
    return null;
  },
});

// Publish/unpublish store
export const setPublished = mutation({
  args: {
    storeId: v.id("stores"),
    published: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const store = await ctx.db.get(args.storeId);
    if (!store || store.userId !== userId) {
      throw new Error("Store not found");
    }

    await ctx.db.patch(args.storeId, { published: args.published });
    return null;
  },
});

// Check if custom domain is available
export const checkDomainAvailable = query({
  args: { domain: v.string() },
  handler: async (ctx, args) => {
    const domain = args.domain.toLowerCase().trim();

    const existing = await ctx.db
      .query("stores")
      .filter((q) => q.eq(q.field("customDomain"), domain))
      .unique();

    return !existing;
  },
});

// Set custom domain for store
export const setCustomDomain = mutation({
  args: {
    storeId: v.id("stores"),
    customDomain: v.union(v.string(), v.null()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const store = await ctx.db.get(args.storeId);
    if (!store || store.userId !== userId) {
      throw new Error("Store not found");
    }

    // Validate domain format
    if (args.customDomain) {
      const domain = args.customDomain.toLowerCase().trim();

      // Basic domain validation
      const domainRegex =
        /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/;
      if (!domainRegex.test(domain)) {
        throw new Error("Invalid domain format");
      }

      // Check if domain is already taken
      const existing = await ctx.db
        .query("stores")
        .filter((q) =>
          q.and(
            q.eq(q.field("customDomain"), domain),
            q.neq(q.field("_id"), args.storeId)
          )
        )
        .unique();

      if (existing) {
        throw new Error("This domain is already connected to another store");
      }

      await ctx.db.patch(args.storeId, { customDomain: domain });
    } else {
      await ctx.db.patch(args.storeId, { customDomain: undefined });
    }

    return null;
  },
});

// Get store by custom domain (for domain routing)
export const getByCustomDomain = query({
  args: { domain: v.string() },
  handler: async (ctx, args) => {
    const domain = args.domain.toLowerCase().trim();

    const store = await ctx.db
      .query("stores")
      .filter((q) => q.eq(q.field("customDomain"), domain))
      .unique();

    if (!store || !store.published) return null;

    return store;
  },
});
