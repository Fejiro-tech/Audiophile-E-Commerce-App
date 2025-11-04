// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  cart: defineTable({
    name: v.string(),
    price: v.number(),
    quantity: v.number(),
    image: v.string(),
    userId: v.optional(v.string()), // Optional: if you want user-specific carts
  }),
});