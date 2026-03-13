import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Generate upload URL for client-side upload
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to upload files");

    return await ctx.storage.generateUploadUrl();
  },
});

// Get URL for a stored file
export const getFileUrl = query({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});

// Save uploaded file reference and get URL
export const saveFile = mutation({
  args: {
    storageId: v.id("_storage"),
    type: v.union(v.literal("logo"), v.literal("banner"), v.literal("product")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to upload files");

    const url = await ctx.storage.getUrl(args.storageId);
    if (!url) throw new Error("File not found");

    return url;
  },
});

// Delete a file
export const deleteFile = mutation({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Please sign in to delete files");

    await ctx.storage.delete(args.storageId);
    return null;
  },
});
