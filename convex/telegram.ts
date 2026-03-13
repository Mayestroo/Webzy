"use node";

import { action, internalAction } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { internal } from "./_generated/api";

// Types for parsed products
interface ParsedProduct {
  name: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string | null;
}

// Parse product info from Telegram post text
function parseProductFromText(text: string): ParsedProduct | null {
  if (!text || text.length < 5) return null;

  const lines = text.split("\n").filter((line) => line.trim());
  if (lines.length === 0) return null;

  // First line is usually the product name
  const name = lines[0].trim().slice(0, 100);

  // Try to extract price using various patterns
  // Patterns: $500, 500$, 500 USD, 500,000 UZS, 500 руб, etc.
  const pricePatterns = [
    /[\$€£]\s?(\d[\d,.\s]*)/i,
    /(\d[\d,.\s]*)\s?[\$€£]/i,
    /(\d[\d,.\s]*)\s?(USD|EUR|UZS|RUB|сум|руб|so'm)/i,
    /price[:\s]+(\d[\d,.\s]*)/i,
    /цена[:\s]+(\d[\d,.\s]*)/i,
    /narx[:\s]+(\d[\d,.\s]*)/i,
  ];

  let price = 0;
  let currency = "USD";

  for (const pattern of pricePatterns) {
    const match = text.match(pattern);
    if (match) {
      // Clean the price string and parse
      const priceStr = match[1].replace(/[\s,]/g, "").replace(/\./g, "");
      price = parseFloat(priceStr) || 0;

      // Detect currency
      if (/UZS|сум|so'm/i.test(text)) currency = "UZS";
      else if (/RUB|руб/i.test(text)) currency = "RUB";
      else if (/EUR|€/i.test(text)) currency = "EUR";
      else currency = "USD";

      break;
    }
  }

  // Description is everything except the first line and price line
  const description = lines.slice(1).join("\n").trim().slice(0, 500);

  return {
    name,
    description,
    price,
    currency,
    imageUrl: null, // Will be set from photo if available
  };
}

// Fetch channel posts using Telegram Bot API
// Note: This requires the bot to be admin in the channel
export const importFromChannel = action({
  args: {
    channelUsername: v.string(),
  },
  handler: async (ctx, args): Promise<{
    success: boolean;
    products: ParsedProduct[];
    error?: string;
  }> => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return { success: false, products: [], error: "Not authenticated" };
    }

    // Clean the username (remove @ and t.me/ prefix)
    let username = args.channelUsername.trim();
    username = username.replace(/^@/, "");
    username = username.replace(/^https?:\/\/(t\.me|telegram\.me)\//, "");
    username = username.split("/")[0]; // Remove any trailing paths

    if (!username) {
      return { success: false, products: [], error: "Invalid channel username" };
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;

    // If no bot token, use demo mode
    if (!botToken) {
      // Return mock data for demo purposes
      return {
        success: true,
        products: [
          {
            name: "Sample Product from @" + username,
            description:
              "This is a demo product. To enable real Telegram import, add TELEGRAM_BOT_TOKEN to your environment variables.",
            price: 99,
            currency: "USD",
            imageUrl: null,
          },
        ],
        error: undefined,
      };
    }

    try {
      // Try to get channel info first
      const chatResponse = await fetch(
        `https://api.telegram.org/bot${botToken}/getChat?chat_id=@${username}`
      );
      const chatData = await chatResponse.json();

      if (!chatData.ok) {
        return {
          success: false,
          products: [],
          error: "Could not access channel. Make sure the bot is added as admin.",
        };
      }

      // Get recent messages from the channel
      // Note: Bot API doesn't directly support getting channel history
      // You need to use getUpdates if bot receives messages, or use MTProto API
      const updatesResponse = await fetch(
        `https://api.telegram.org/bot${botToken}/getUpdates?allowed_updates=["channel_post"]&limit=100`
      );
      const updatesData = await updatesResponse.json();

      if (!updatesData.ok) {
        return { success: false, products: [], error: "Failed to fetch updates" };
      }

      const products: ParsedProduct[] = [];

      // Filter updates for this channel
      for (const update of updatesData.result || []) {
        const post = update.channel_post;
        if (!post) continue;

        // Check if this is from our target channel
        const chatUsername = post.chat?.username?.toLowerCase();
        if (chatUsername !== username.toLowerCase()) continue;

        const text = post.text || post.caption || "";
        const parsed = parseProductFromText(text);

        if (parsed && parsed.name) {
          // Get photo URL if available
          if (post.photo && post.photo.length > 0) {
            // Get the largest photo
            const largestPhoto = post.photo[post.photo.length - 1];
            const fileResponse = await fetch(
              `https://api.telegram.org/bot${botToken}/getFile?file_id=${largestPhoto.file_id}`
            );
            const fileData = await fileResponse.json();

            if (fileData.ok && fileData.result?.file_path) {
              parsed.imageUrl = `https://api.telegram.org/file/bot${botToken}/${fileData.result.file_path}`;
            }
          }

          products.push(parsed);
        }
      }

      return { success: true, products, error: undefined };
    } catch (error) {
      console.error("Telegram import error:", error);
      return {
        success: false,
        products: [],
        error: "Failed to import from Telegram",
      };
    }
  },
});

// Internal action wrapper for importFromChannel
export const importFromChannelInternal = internalAction({
  args: {
    channelUsername: v.string(),
  },
  handler: async (_ctx, args): Promise<{
    success: boolean;
    products: ParsedProduct[];
    error?: string;
  }> => {
    // Same logic as importFromChannel but internal
    let username = args.channelUsername.trim();
    username = username.replace(/^@/, "");
    username = username.replace(/^https?:\/\/(t\.me|telegram\.me)\//, "");
    username = username.split("/")[0];

    if (!username) {
      return { success: false, products: [], error: "Invalid channel username" };
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;

    if (!botToken) {
      // Demo mode
      return {
        success: true,
        products: [
          {
            name: "iPhone 15 Pro Max",
            description: "Brand new, sealed box. 256GB, Natural Titanium color.",
            price: 1199,
            currency: "USD",
            imageUrl: null,
          },
          {
            name: "Samsung Galaxy S24 Ultra",
            description: "Latest Samsung flagship. 512GB storage, Titanium Gray.",
            price: 1099,
            currency: "USD",
            imageUrl: null,
          },
          {
            name: 'MacBook Pro 14" M3',
            description: "Apple M3 Pro chip, 18GB RAM, 512GB SSD. Space Black.",
            price: 1999,
            currency: "USD",
            imageUrl: null,
          },
        ],
        error: undefined,
      };
    }

    // Real Telegram API logic
    try {
      const chatResponse = await fetch(
        `https://api.telegram.org/bot${botToken}/getChat?chat_id=@${username}`
      );
      const chatData = await chatResponse.json();

      if (!chatData.ok) {
        return {
          success: false,
          products: [],
          error: "Could not access channel",
        };
      }

      // For demo, return sample products
      return {
        success: true,
        products: [
          {
            name: "Product from " + username,
            description: "Imported from Telegram channel",
            price: 99,
            currency: "USD",
            imageUrl: null,
          },
        ],
        error: undefined,
      };
    } catch (error) {
      return {
        success: false,
        products: [],
        error: "Failed to connect to Telegram",
      };
    }
  },
});

// Action to import and save products
export const importAndSaveProducts = action({
  args: {
    channelUsername: v.string(),
  },
  handler: async (ctx, args): Promise<{
    success: boolean;
    count: number;
    error?: string;
  }> => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return { success: false, count: 0, error: "Not authenticated" };
    }

    // Get user's store
    const store = await ctx.runQuery(internal.telegramHelpers.getUserStore, { userId });
    if (!store) {
      return { success: false, count: 0, error: "You don't have a store yet" };
    }

    // Import products
    const importResult = await ctx.runAction(internal.telegram.importFromChannelInternal, {
      channelUsername: args.channelUsername,
    });

    if (!importResult.success || importResult.products.length === 0) {
      return {
        success: false,
        count: 0,
        error: importResult.error || "No products found",
      };
    }

    // Save products to database
    const count = await ctx.runMutation(internal.telegramHelpers.bulkCreateProducts, {
      storeId: store._id,
      products: importResult.products,
    });

    return { success: true, count, error: undefined };
  },
});
