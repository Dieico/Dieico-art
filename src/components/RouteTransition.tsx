"use client";

export function RouteTransition({ children }: { children: React.ReactNode }) {
  // Always keep a stable root wrapper so switching URLs between / and section paths
  // never unmounts or remounts the unified HubPage tree.
  return <div className="w-full min-h-dvh">{children}</div>;
}
