import { createTool, type ToolCtx } from "@convex-dev/agent";
import z from "zod";
import { internal } from "../../../_generated/api";

export const resolveConversation = createTool({
    description: "Resolve a conversation",
    inputSchema: z.object({}),
    execute: async (ctx: ToolCtx) => {
        if (!ctx.threadId) {
            return "Missing thread ID";
        }

        await ctx.runMutation(internal.system.conversations.resolve, {
            threadId: ctx.threadId,
        });

        return "Conversation resolved.";
    },
});