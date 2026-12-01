export type ColorScheme = "light" | "dark";

export function getStoredColorScheme(): ColorScheme | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem("color-scheme");
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

export function syncMetaColorScheme(scheme: ColorScheme | null) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = scheme ?? "dark";
  }
}

export function toggleColorScheme(): ColorScheme {
  const current: ColorScheme = getStoredColorScheme() ?? "dark";
  const target: ColorScheme = current === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("color-scheme", target);
  } catch {
    // ignore storage errors
  }
  syncMetaColorScheme(target);
  return target;
}
