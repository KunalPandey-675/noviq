"use client";

import { AuthLayout } from "../layout/auth-layout";
import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";

import { SignInView } from "../view/sign-in-view";

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <AuthLoading>
                <AuthLayout>
                    <p>Loading...</p>
                </AuthLayout>
            </AuthLoading>
            <Authenticated>
                {children}
            </Authenticated>
            <Unauthenticated>
                <AuthLayout>
                    <SignInView />
                </AuthLayout>
            </Unauthenticated>
        </>
    )
}