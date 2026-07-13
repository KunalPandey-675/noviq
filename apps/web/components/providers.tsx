'use client'

import { ConvexReactClient } from 'convex/react'
import { ConvexProviderWithClerk } from 'convex/react-clerk'
import { useAuth } from '@clerk/nextjs'
import { TooltipProvider } from '@workspace/ui/components/tooltip'

if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
    throw new Error('Missing NEXT_PUBLIC_CONVEX_URL in your .env file')
    }

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL || "")

// Clerk's default JWT does not include org_id. We wrap useAuth to request
// the token via the "convex" JWT template (configured in Clerk Dashboard),
// which should include the `org_id` claim for the active organization.
function useAuthWithOrg() {
    const { getToken, ...rest } = useAuth()

    return {
        ...rest,
        getToken: async (opts?: { template?: string; skipCache?: boolean }) => {
            return getToken({ template: "convex", ...opts })
        },
    }
}

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ConvexProviderWithClerk client={convex} useAuth={useAuthWithOrg}>
            <TooltipProvider>
                {children}
            </TooltipProvider>
        </ConvexProviderWithClerk>
    )
}