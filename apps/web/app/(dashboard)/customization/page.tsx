import { CustomizationView } from "@/modules/customization/ui/views/customization-view"
import { Show } from "@clerk/nextjs";
import { PremiumFeatureOverlay } from "@/modules/billing/ui/components/premium-feature-overlay";

const Page = () => {
    return (
        <Show
            when={{ plan: "pro" }}
            fallback={
                <PremiumFeatureOverlay>
                    <CustomizationView />
                </PremiumFeatureOverlay>
            }
        >
            <CustomizationView />
        </Show>
    );
};


export default Page