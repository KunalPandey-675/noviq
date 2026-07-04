"use client";

import { useMutation, useQuery, Authenticated, Unauthenticated } from "convex/react"
import { api } from "@workspace/backend/_generated/api"
import { Button } from "@workspace/ui/components/button";
import { SignInButton, UserButton } from "@clerk/nextjs";

export default function Page() {
  const users = useQuery(api.users.getMany)
  const addUser = useMutation(api.users.add)

  return (
    <>
      <Authenticated>
        <div className="min-h-svh bg-background text-foreground flex flex-col">
          {/* Navbar */}
          <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
            <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded-lg bg-primary flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="size-4 text-primary-foreground"
                  >
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <span className="font-semibold text-base tracking-tight">Noviq</span>
              </div>
              <UserButton />
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1 mx-auto max-w-6xl w-full px-6 py-12 space-y-10">
            {/* Welcome banner */}
            <section className="rounded-2xl border border-border/60 bg-card p-8 shadow-sm">
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight">Welcome back 👋</h1>
                  <p className="mt-1 text-sm text-muted-foreground">Here&apos;s an overview of your workspace.</p>
                </div>
                <Button onClick={() => addUser()} size="default">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-4">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add user
                </Button>
              </div>
            </section>

            {/* Users list */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Users</h2>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {users ? `${users.length} total` : "—"}
                </span>
              </div>

              {users === undefined ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-20 rounded-xl border border-border/40 bg-muted/40 animate-pulse"
                    />
                  ))}
                </div>
              ) : users.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16 text-center gap-3">
                  <div className="size-12 rounded-full bg-muted flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-6 text-muted-foreground">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-sm">No users yet</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Click &quot;Add user&quot; to get started.</p>
                  </div>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {users.map((user: Record<string, unknown>, idx: number) => (
                    <div
                      key={String(user._id ?? idx)}
                      className="rounded-xl border border-border/60 bg-card px-5 py-4 shadow-sm hover:shadow-md hover:border-border transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 text-primary">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">
                            {String(user.name ?? user.email ?? "User")}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {String(user._id ?? "—")}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </main>
        </div>
      </Authenticated>

      <Unauthenticated>
        <div className="min-h-svh bg-background text-foreground flex items-center justify-center px-6">
          <div className="w-full max-w-sm text-center space-y-8">
            {/* Logo */}
            <div className="flex flex-col items-center gap-3">
              <div className="size-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="size-7 text-primary-foreground"
                >
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">Noviq</h1>
                <p className="text-sm text-muted-foreground mt-1">Sign in to access your workspace</p>
              </div>
            </div>

            {/* Sign-in card */}
            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-4">
              <div className="space-y-1">
                <h2 className="font-medium text-base">Get started</h2>
                <p className="text-xs text-muted-foreground">Authenticate to continue to your dashboard.</p>
              </div>
              <SignInButton mode="modal">
                <button className="group/button inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/80 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
                  </svg>
                  Sign in
                </button>
              </SignInButton>
            </div>

            <p className="text-xs text-muted-foreground">
              By signing in you agree to our{" "}
              <span className="underline underline-offset-2 cursor-pointer hover:text-foreground transition-colors">Terms</span>
              {" & "}
              <span className="underline underline-offset-2 cursor-pointer hover:text-foreground transition-colors">Privacy Policy</span>
            </p>
          </div>
        </div>
      </Unauthenticated>
    </>
  )
}
