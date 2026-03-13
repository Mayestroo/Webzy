import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get analytics for current user's store
export const getMyAnalytics = query({
  args: {
    days: v.optional(v.number()), // default 30
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const store = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!store) return [];

    const analytics = await ctx.db
      .query("analytics")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .collect();

    // Sort by date descending and limit
    const days = args.days ?? 30;
    return analytics
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, days);
  },
});

// Get analytics summary for current user's store
export const getMySummary = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const store = await ctx.db
      .query("stores")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!store) return null;

    const analytics = await ctx.db
      .query("analytics")
      .withIndex("by_store", (q) => q.eq("storeId", store._id))
      .collect();

    // Calculate totals
    const totals = analytics.reduce(
      (acc, a) => ({
        pageViews: acc.pageViews + a.pageViews,
        productClicks: acc.productClicks + a.productClicks,
        orderClicks: acc.orderClicks + a.orderClicks,
      }),
      { pageViews: 0, productClicks: 0, orderClicks: 0 }
    );

    // Get today's date
    const today = new Date().toISOString().split("T")[0];
    const todayData = analytics.find((a) => a.date === today);

    return {
      total: totals,
      today: todayData ?? { pageViews: 0, productClicks: 0, orderClicks: 0 },
    };
  },
});

// Track page view (public - called from store pages)
export const trackPageView = mutation({
  args: {
    storeSlug: v.string(),
  },
  handler: async (ctx, args) => {
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.storeSlug))
      .unique();

    if (!store) return null;

    const today = new Date().toISOString().split("T")[0];

    const existing = await ctx.db
      .query("analytics")
      .withIndex("by_store_and_date", (q) =>
        q.eq("storeId", store._id).eq("date", today)
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, {
        pageViews: existing.pageViews + 1,
      });
    } else {
      await ctx.db.insert("analytics", {
        storeId: store._id,
        date: today,
        pageViews: 1,
        productClicks: 0,
        orderClicks: 0,
      });
    }

    return null;
  },
});

// Track product click (public)
export const trackProductClick = mutation({
  args: {
    storeSlug: v.string(),
  },
  handler: async (ctx, args) => {
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.storeSlug))
      .unique();

    if (!store) return null;

    const today = new Date().toISOString().split("T")[0];

    const existing = await ctx.db
      .query("analytics")
      .withIndex("by_store_and_date", (q) =>
        q.eq("storeId", store._id).eq("date", today)
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, {
        productClicks: existing.productClicks + 1,
      });
    } else {
      await ctx.db.insert("analytics", {
        storeId: store._id,
        date: today,
        pageViews: 0,
        productClicks: 1,
        orderClicks: 0,
      });
    }

    return null;
  },
});

// Track order click (public)
export const trackOrderClick = mutation({
  args: {
    storeSlug: v.string(),
  },
  handler: async (ctx, args) => {
    const store = await ctx.db
      .query("stores")
      .withIndex("by_slug", (q) => q.eq("slug", args.storeSlug))
      .unique();

    if (!store) return null;

    const today = new Date().toISOString().split("T")[0];

    const existing = await ctx.db
      .query("analytics")
      .withIndex("by_store_and_date", (q) =>
        q.eq("storeId", store._id).eq("date", today)
      )
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, {
        orderClicks: existing.orderClicks + 1,
      });
    } else {
      await ctx.db.insert("analytics", {
        storeId: store._id,
        date: today,
        pageViews: 0,
        productClicks: 0,
        orderClicks: 1,
      });
    }

    return null;
  },
});
