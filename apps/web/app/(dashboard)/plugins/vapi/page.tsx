import { VapiView } from "@/modules/plugins/ui/views/vapi-view"

import { Show } from "@clerk/nextjs";
import { PremiumFeatureOverlay } from "@/modules/billing/ui/components/premium-feature-overlay";

const Page = () => {
    return (
        <Show
            when={{ plan: "pro" }}
            fallback={
                <PremiumFeatureOverlay>
                    <VapiView />
                </PremiumFeatureOverlay>
            }
        >
            <VapiView />
        </Show>
    );
};


export default Page