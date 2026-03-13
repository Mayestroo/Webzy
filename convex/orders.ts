import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// List orders for current user's store
export const listMyOrders = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const store = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!store) return [];

    const orders = await ctx.db
      .query("orders")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .order("desc")
      .collect();

    return orders;
  },
});

// Get order with product details
export const getWithProduct = query({
  args: { orderId: v.id("orders") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const order = await ctx.db.get(args.orderId);
    if (!order) return null;

    const store = await ctx.db.get(order.storeId);
    if (!store || store.userId !== userId) return null;

    let product = null;
    if (order.productId) {
      product = await ctx.db.get(order.productId);
    }

    return { order, product };
  },
});

// Create order (public - from store visitors)
export const create = mutation({
  args: {
    storeSlug: v.string(),
    productId: v.optional(v.id("products")),
    customerName: v.optional(v.string()),
    customerPhone: v.optional(v.string()),
    message: v.optional(v.string()),
    channel: v.string(),
  },
  handler: async (ctx, args) => {
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.storeSlug))
      .unique();

    if (!store) throw new Error("Store not found");

    const orderId = await ctx.db.insert("orders", {
      storeId: store._id,
      productId: args.productId,
      customerName: args.customerName,
      customerPhone: args.customerPhone,
      message: args.message,
      status: "new",
      channel: args.channel,
    });

    return orderId;
  },
});

// Update order status
export const updateStatus = mutation({
  args: {
    orderId: v.id("orders"),
    status: v.union(
      v.literal("new"),
      v.literal("seen"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to continue");

    const order = await ctx.db.get(args.orderId);
    if (!order) throw new Error("Order not found");

    const store = await ctx.db.get(order.storeId);
    if (!store || store.userId !== userId) {
      throw new Error("Not authorized to update this order");
    }

    await ctx.db.patch(args.orderId, { status: args.status });
    return null;
  },
});

// Get order counts by status
export const getOrderCounts = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return { new: 0, seen: 0, completed: 0, cancelled: 0, total: 0 };

    const store = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!store) return { new: 0, seen: 0, completed: 0, cancelled: 0, total: 0 };

    const orders = await ctx.db
      .query("orders")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .collect();

    const counts = {
      new: 0,
      seen: 0,
      completed: 0,
      cancelled: 0,
      total: orders.length,
    };

    for (const order of orders) {
      counts[order.status]++;
    }

    return counts;
  },
});
