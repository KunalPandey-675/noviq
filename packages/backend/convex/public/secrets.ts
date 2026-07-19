import { v } from "convex/values";
import { internal } from "../_generated/api";
import { action } from "../_generated/server";
import { getSecretValue } from "../lib/secrets";

export const getVapiSecrets = action({
    args: {
        organizationId: v.string()
    },
    handler: async (ctx, args): Promise<{ publicApiKey: string } | null> => {
        const plugin = await ctx.runQuery(
            internal.system.plugins.getByOrganizationIdAndService,
            {
                organizationId: args.organizationId,
                service: "vapi",
            },
        );

        if (!plugin) {
            return null;
        }

        const secretData = await getSecretValue<{
            privateApiKey: string;
            publicApiKey: string;
        }>(ctx, plugin.secretName);

        if (!secretData) {
            return null;
        }

        if (!secretData.publicApiKey) {
            return null;
        }

        if (!secretData.privateApiKey) {
            return null;
        }

        return {
            publicApiKey: secretData.publicApiKey,
        };
    },
});
