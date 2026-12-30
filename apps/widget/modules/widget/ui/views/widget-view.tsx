"use client";

import dynamic from "next/dynamic";
import { LoaderIcon } from "lucide-react";
import { useAtomValue } from "jotai";
import { screenAtom } from "@/modules/widget/atoms/widget-atoms";
import { WidgetErrorScreen } from "@/modules/widget/ui/screens/widget-error-screen";
import { WidgetLoadingScreen } from "@/modules/widget/ui/screens/widget-loading-screen";

function ScreenLoading() {
    return (
        <div className="flex flex-1 items-center justify-center text-muted-foreground">
            <LoaderIcon className="animate-spin" />
        </div>
    );
}

const WidgetAuthScreen = dynamic(
    () =>
        import("@/modules/widget/ui/screens/widget-auth-screen").then(
            (mod) => mod.WidgetAuthScreen
        ),
    { ssr: false, loading: ScreenLoading }
);

const WidgetSelectionScreen = dynamic(
    () =>
        import("@/modules/widget/ui/screens/widget-selection-screen").then(
            (mod) => mod.WidgetSelectionScreen
        ),
    { ssr: false, loading: ScreenLoading }
);

const WidgetInboxScreen = dynamic(
    () =>
        import("@/modules/widget/ui/screens/widget-inbox-screen").then(
            (mod) => mod.WidgetInboxScreen
        ),
    { ssr: false, loading: ScreenLoading }
);

const WidgetChatScreen = dynamic(
    () =>
        import("@/modules/widget/ui/screens/widget-chat-screen").then(
            (mod) => mod.WidgetChatScreen
        ),
    { ssr: false, loading: ScreenLoading }
);

const WidgetVoiceScreen = dynamic(
    () =>
        import("@/modules/widget/ui/screens/widget-voice-screen").then(
            (mod) => mod.WidgetVoiceScreen
        ),
    { ssr: false, loading: ScreenLoading }
);

const WidgetContactScreen = dynamic(
    () =>
        import("@/modules/widget/ui/screens/widget-contact-screen").then(
            (mod) => mod.WidgetContactScreen
        ),
    { ssr: false, loading: ScreenLoading }
);

interface Props {
    organizationId: string;
};

export const WidgetView = ({ organizationId }: Props) => {
    const screen = useAtomValue(screenAtom);

    const screenComponents = {
        loading: <WidgetLoadingScreen organizationId={organizationId} />,
        error: <WidgetErrorScreen />,
        auth: <WidgetAuthScreen />,
        voice: <WidgetVoiceScreen />,
        inbox: <WidgetInboxScreen />,
        selection: <WidgetSelectionScreen />,
        chat: <WidgetChatScreen />,
        contact: <WidgetContactScreen />,
    }

    return (
        <main className="flex h-full w-full flex-col overflow-hidden rounded-xl border bg-muted">
            {screenComponents[screen]}
        </main>
    );
};
