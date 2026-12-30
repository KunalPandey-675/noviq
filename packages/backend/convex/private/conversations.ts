import { mutation, query } from "../_generated/server";
import { ConvexError, v } from "convex/values";
import { supportAgent } from "../system/ai/agents/supportAgent";
import { paginationOptsValidator, PaginationResult } from "convex/server";
import { Doc } from "../_generated/dataModel";

export const updateStatus = mutation({
    args: {
        conversationId: v.id("conversations"),
        status: v.union(
            v.literal("unresolved"),
            v.literal("escalated"),
            v.literal("resolved")
        ),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();

        if (identity === null) {
            throw new ConvexError({
                code: "UNAUTHORIZED",
                message: "Identity not found",
            });
        }

        const orgId = identity.orgId as string;

        if (!orgId) {
            throw new ConvexError({
                code: "UNAUTHORIZED",
                message: "Organization not found",
            });
        }

        const conversation = await ctx.db.get(args.conversationId);

        if (!conversation) {
            throw new ConvexError({
                code: "NOT_FOUND",
                message: "Conversation not found"
            });
        }

        if (conversation.organizationId !== orgId) {
            throw new ConvexError({
                code: "UNAUTHORZIED",
                message: "Invalid Organization ID",
            });
        }

        await ctx.db.patch(args.conversationId, {
            status: args.status,
        });
    },
});
export const getOne = query({
    args: {
        conversationId: v.id("conversations"),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();

        if (identity === null) {
            throw new ConvexError({
                code: "UNAUTHORIZED",
                message: "Identity not found",
            });
        }

        const orgId = identity.orgId as string;

        if (!orgId) {
            throw new ConvexError({
                code: "UNAUTHORIZED",
                message: "Organization not found",
            });
        }

        const conversation = await ctx.db.get(args.conversationId);

        if (!conversation) {
            throw new ConvexError({
                code: "NOT_FOUND",
                message: "Conversation not found"
            });
        }

        if (conversation.organizationId !== orgId) {
            throw new ConvexError({
                code: "UNAUTHORZIED",
                message: "Invalid Organization ID",
            });
        }

        const contactSession = await ctx.db.get(conversation.contactSessionId);

        if (!contactSession) {
            throw new ConvexError({
                code: "NOT_FOUND",
                message: "Contact Session not found"
            });
        }

        return {
            ...conversation,
            contactSession,
        };
    },
});

export const getMany = query({
    args: {
        paginationOpts: paginationOptsValidator,
        status: v.optional(
            v.union(
                v.literal("unresolved"),
                v.literal("escalated"),
                v.literal("resolved")
            )
        ),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();

        if (identity === null) {
            throw new ConvexError({
                code: "UNAUTHORIZED",
                message: "Identity not found",
            });
        }

        const orgId = (identity.org_id ?? identity.orgId) as string | undefined;

        if (!orgId) {
            throw new ConvexError({
                code: "UNAUTHORIZED",
                message: "Organization not found",
            });
        }

        let conversations: PaginationResult<Doc<"conversations">>;

        if (args.status) {
            conversations = await ctx.db
                .query("conversations")
                .withIndex("by_status_and_organization_id", (q) =>
                    q
                        .eq(
                            "status",
                            args.status as Doc<"conversations">["status"],
                        )
                        .eq("organizationId", orgId)
                )
                .order("desc")
                .paginate(args.paginationOpts)
        } else {
            conversations = await ctx.db
                .query("conversations")
                .withIndex("by_organization_id", (q) => q.eq("organizationId", orgId))
                .order("desc")
                .paginate(args.paginationOpts)
        }

        const conversationsWithAdditionalData = await Promise.all(
            conversations.page.map(async (conversation) => {
                const contactSession = await ctx.db.get(conversation.contactSessionId);

                if (!contactSession) {
                    return null;
                }

                let lastMessage: {
                    text?: string;
                    message: { role: string };
                } | null = null;

                if (conversation.lastMessageText !== undefined) {
                    lastMessage = {
                        text: conversation.lastMessageText,
                        message: { role: conversation.lastMessageRole ?? "assistant" },
                    };
                } else {
                    const messages = await supportAgent.listMessages(ctx, {
                        threadId: conversation.threadId,
                        paginationOpts: { numItems: 10, cursor: null },
                    });

                    const latest = messages.page.find((message) => message.text?.trim());
                    lastMessage = latest
                        ? {
                            text: latest.text,
                            message: { role: latest.message?.role ?? "assistant" },
                        }
                        : null;
                }

                return {
                    ...conversation,
                    lastMessage,
                    contactSession,
                };
            })
        );

        const validConversations = conversationsWithAdditionalData.filter(
            (conv): conv is NonNullable<typeof conv> => conv !== null,
        );

        return {
            ...conversations,
            page: validConversations,
        };
    },
});