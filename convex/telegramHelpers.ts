import { internalMutation, internalQuery } from "./_generated/server";
import { v } from "convex/values";

// Product validator for reuse
const productValidator = v.object({
  name: v.string(),
  description: v.string(),
  price: v.number(),
  currency: v.string(),
  imageUrl: v.union(v.string(), v.null()),
});

// Bulk create products from import
export const bulkCreateProducts = internalMutation({
  args: {
    storeId: v.id("stores"),
    products: v.array(productValidator),
  },
  handler: async (ctx, args) => {
    let created = 0;

    // Get current max sort order
    const existingProducts = await ctx.db
      .query("products")
      .withIndex("by_store", (q) => q.eq("storeId", args.storeId))
      .collect();

    let sortOrder = existingProducts.reduce((max, p) => Math.max(max, p.sortOrder), 0);

    for (const product of args.products) {
      sortOrder++;
      await ctx.db.insert("products", {
        storeId: args.storeId,
        name: product.name,
        description: product.description || undefined,
        price: product.price,
        currency: product.currency,
        imageUrls: product.imageUrl ? [product.imageUrl] : [],
        category: undefined,
        inStock: true,
        featured: false,
        sortOrder,
        views: 0,
      });
      created++;
    }

    return created;
  },
});

// Internal query to get user's store
export const getUserStore = internalQuery({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .unique();
  },
});
