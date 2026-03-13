import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// List products for current user's store
export const listMyProducts = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const store = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!store) return [];

    const products = await ctx.db
      .query("products")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .collect();

    return products;
  },
});

// List products for a public store (by slug)
export const listByStoreSlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (!store || !store.published) return [];

    const products = await ctx.db
      .query("products")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .collect();

    return products;
  },
});

// List products for preview (owner can see unpublished)
export const listByStoreSlugForPreview = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique();

    if (!store) return [];
    
    // Allow if published OR if owner
    if (!store.published && (!userId || store.userId !== userId)) {
      return [];
    }

    const products = await ctx.db
      .query("products")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .collect();

    return products;
  },
});

// Get single product
export const get = query({
  args: { productId: v.id("products") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.productId);
  },
});

// Create product
export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    price: v.number(),
    currency: v.string(),
    imageUrls: v.array(v.string()),
    category: v.optional(v.string()),
    inStock: v.boolean(),
    featured: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const store = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!store) throw new Error("You don't have a store yet");

    // Get current max sort order
    const products = await ctx.db
      .query("products")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .collect();

    const maxSortOrder = products.reduce((max, p) => Math.max(max, p.sortOrder), 0);

    const productId = await ctx.db.insert("products", {
      storeId: store._id,
      name: args.name,
      description: args.description,
      price: args.price,
      currency: args.currency,
      imageUrls: args.imageUrls,
      category: args.category,
      inStock: args.inStock,
      featured: args.featured,
      sortOrder: maxSortOrder + 1,
      views: 0,
    });

    return productId;
  },
});

// Update product
export const update = mutation({
  args: {
    productId: v.id("products"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    price: v.optional(v.number()),
    currency: v.optional(v.string()),
    imageUrls: v.optional(v.array(v.string())),
    category: v.optional(v.string()),
    inStock: v.optional(v.boolean()),
    featured: v.optional(v.boolean()),
    sortOrder: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const product = await ctx.db.get(args.productId);
    if (!product) throw new Error("Product not found");

    const store = await ctx.db.get(product.storeId);
    if (!store || store.userId !== userId) {
      throw new Error("Not authorized to edit this product");
    }

    const { productId, ...updates } = args;
    const filteredUpdates: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(updates)) {
      if (value !== undefined) {
        filteredUpdates[key] = value;
      }
    }

    await ctx.db.patch(productId, filteredUpdates);
    return null;
  },
});

// Delete product
export const remove = mutation({
  args: { productId: v.id("products") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const product = await ctx.db.get(args.productId);
    if (!product) throw new Error("Product not found");

    const store = await ctx.db.get(product.storeId);
    if (!store || store.userId !== userId) {
      throw new Error("Not authorized to delete this product");
    }

    await ctx.db.delete(args.productId);
    return null;
  },
});

// Increment product views (public)
export const incrementViews = mutation({
  args: { productId: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.productId);
    if (!product) return null;

    await ctx.db.patch(args.productId, { views: product.views + 1 });
    return null;
  },
});
