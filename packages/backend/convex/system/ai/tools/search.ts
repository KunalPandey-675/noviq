import { createTool } from "@convex-dev/agent";
import z from "zod";
import { internal } from "../../../_generated/api";
import rag from "../rag";

export const search = createTool({
    description: "Search the knowledge base for relevant information to help answer user questions",
    inputSchema: z.object({
        query: z
            .string()
            .describe("The search query to find relevant information")
    }),
    execute: async (ctx, args) => {
        if (!ctx.threadId) {
            return "Missing thread ID";
        }

        const conversation = await ctx.runQuery(
            internal.system.conversations.getByThreadId,
            { threadId: ctx.threadId },
        );

        if (!conversation) {
            return "Conversation not found";
        }

        const orgId = conversation.organizationId;

        const searchResult = await rag.search(ctx, {
            namespace: orgId,
            query: args.query,
            limit: 5,
        });

        if (!searchResult.text?.trim() || searchResult.entries.length === 0) {
            return "No relevant information found in the knowledge base.";
        }

        const titles = searchResult.entries
            .map((entry) => entry.title)
            .filter((title): title is string => Boolean(title));

        const titleText = titles.length > 0
            ? `Source documents: ${titles.join(", ")}.`
            : "Source documents: untitled.";

        return `${titleText}\n\n${searchResult.text}`;
    },
});