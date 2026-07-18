import { v } from "convex/values";
import { internal } from "../_generated/api";
import { internalAction, internalMutation, internalQuery } from "../_generated/server";
import { encryptSecretValue } from "../lib/secrets";

export const upsert = internalAction({
  args: {
    organizationId: v.string(),
    service: v.union(v.literal("vapi")),
    value: v.any(),
  },
  handler: async (ctx, args) => {
    const secretName = `tenant/${args.organizationId}/${args.service}`;

    const encryptedValue = await encryptSecretValue(args.value);

    await ctx.runMutation(internal.system.secrets.upsertEncrypted, {
      secretName,
      encryptedValue,
    });

    await ctx.runMutation(internal.system.plugins.upsert, {
      service: args.service,
      secretName,
      organizationId: args.organizationId,
    });

    return { status: "success" };
  },
});

export const upsertEncrypted = internalMutation({
  args: {
    secretName: v.string(),
    encryptedValue: v.string(),
  },
  handler: async (ctx, args) => {
    const existingSecret = await ctx.db
      .query("secrets")
      .withIndex("by_secret_name", (q) => q.eq("secretName", args.secretName))
      .unique();

    if (existingSecret) {
      await ctx.db.patch(existingSecret._id, {
        encryptedValue: args.encryptedValue,
      });
    } else {
      await ctx.db.insert("secrets", {
        secretName: args.secretName,
        encryptedValue: args.encryptedValue,
      });
    }
  },
});

export const getBySecretName = internalQuery({
  args: {
    secretName: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("secrets")
      .withIndex("by_secret_name", (q) => q.eq("secretName", args.secretName))
      .unique();
  },
});
