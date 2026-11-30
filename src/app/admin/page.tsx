"use client";

import { useEffect } from "react";

export default function AdminPage() {
  useEffect(() => {
    window.location.replace("/admin/index.html");
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b0d12] text-white font-mono text-sm">
      <p>Carregando TinaCMS Admin...</p>
    </div>
  );
}
