import { createTool, type ToolCtx } from "@convex-dev/agent";
import z from "zod";
import { internal } from "../../../_generated/api";

export const escalateConversation = createTool({
    description: "Escalate a conversation",
    inputSchema: z.object({}),
    execute: async (ctx: ToolCtx): Promise<string> => {
        if (!ctx.threadId) {
            return "Missing thread ID";
        }

        await ctx.runMutation(internal.system.conversations.escalate, {
            threadId: ctx.threadId,
        });

        return "Conversation escalated to a human operator.";
    },
});