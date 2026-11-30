"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const PAGE_ORDER: Record<string, number> = {
  "/": -1,
  "/hub": -1,
  "/cases": 0,
  "/games": 1,
  "/about": 2,
  "/studio": 3,
  "/contact": 4,
};

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [transitionClass, setTransitionClass] = useState<string>("");

  useEffect(() => {
    if (pathname === prevPathRef.current) return;

    const prevIndex = PAGE_ORDER[prevPathRef.current] ?? -1;
    const nextIndex = PAGE_ORDER[pathname] ?? -1;

    let animClass = "animate-page-fade";
    if (prevIndex >= 0 && nextIndex >= 0) {
      if (nextIndex > prevIndex) {
        // Destination is to the right -> page enters from the right
        animClass = "animate-slide-in-right";
      } else {
        // Destination is to the left -> page enters from the left
        animClass = "animate-slide-in-left";
      }
    }

    setTransitionClass(animClass);
    prevPathRef.current = pathname;

    const timer = setTimeout(() => {
      setTransitionClass("");
    }, 450);

    return () => clearTimeout(timer);
  }, [pathname]);

  // If on / or /hub, do not apply outer translate to preserve orbital mathematics
  if (pathname === "/" || pathname === "/hub") {
    return <>{children}</>;
  }

  return (
    <div className={`w-full min-h-screen ${transitionClass}`}>
      {children}
    </div>
  );
}
