// convex/cart.ts - Enhanced with all features
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get all cart items
export const getCart = query({
  handler: async (ctx) => {
    return await ctx.db.query("cart").collect();
  },
});

// Add item to cart or update quantity if exists
export const addToCart = mutation({
  args: {
    name: v.string(),
    price: v.number(),
    image: v.string(),
    quantity: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const existingItem = await ctx.db
      .query("cart")
      .filter((q) => q.eq(q.field("name"), args.name))
      .first();

    if (existingItem) {
      // Update quantity if item exists
      await ctx.db.patch(existingItem._id, {
        quantity: existingItem.quantity + (args.quantity || 1),
      });
      return existingItem._id;
    } else {
      // Add new item to cart
      const cartId = await ctx.db.insert("cart", {
        name: args.name,
        price: args.price,
        image: args.image,
        quantity: args.quantity || 1,
      });
      return cartId;
    }
  },
});

// Update cart item quantity directly
export const updateCartQuantity = mutation({
  args: {
    id: v.id("cart"),
    quantity: v.number(),
  },
  handler: async (ctx, args) => {
    if (args.quantity <= 0) {
      // Remove item if quantity is 0 or less
      await ctx.db.delete(args.id);
    } else {
      await ctx.db.patch(args.id, {
        quantity: args.quantity,
      });
    }
  },
});

// Increment item quantity
export const incrementQuantity = mutation({
  args: { id: v.id("cart") },
  handler: async (ctx, args) => {
    const item = await ctx.db.get(args.id);
    if (item) {
      await ctx.db.patch(args.id, {
        quantity: item.quantity + 1,
      });
    }
  },
});

// Decrement item quantity
export const decrementQuantity = mutation({
  args: { id: v.id("cart") },
  handler: async (ctx, args) => {
    const item = await ctx.db.get(args.id);
    if (item) {
      if (item.quantity <= 1) {
        // Remove if quantity would be 0
        await ctx.db.delete(args.id);
      } else {
        await ctx.db.patch(args.id, {
          quantity: item.quantity - 1,
        });
      }
    }
  },
});

// Remove single item from cart
export const removeFromCart = mutation({
  args: { id: v.id("cart") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Clear entire cart
export const clearCart = mutation({
  handler: async (ctx) => {
    const allItems = await ctx.db.query("cart").collect();
    for (const item of allItems) {
      await ctx.db.delete(item._id);
    }
  },
});

// Get cart total
export const getCartTotal = query({
  handler: async (ctx) => {
    const items = await ctx.db.query("cart").collect();
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
});

// Get cart count
export const getCartCount = query({
  handler: async (ctx) => {
    const items = await ctx.db.query("cart").collect();
    return items.reduce((count, item) => count + item.quantity, 0);
  },
});