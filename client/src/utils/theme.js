import { useSyncExternalStore } from "react";

// Light is the default; dark is used only after the visitor turns it on. The
// choice is kept per browser and survives logout. public/index.html applies it
// before the first paint, so keep the key and colors there in step.
const STORAGE_KEY = "theme";
const BROWSER_BAR_COLORS = { light: "#f7f8f6", dark: "#101412" };

const listeners = new Set();

export const getTheme = () =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const applyTheme = (theme) => {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", BROWSER_BAR_COLORS[theme]);
  listeners.forEach((listener) => listener());
};

export const setTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies to this visit.
  }
  applyTheme(theme);
};

const handleStorage = (event) => {
  if (event.key === STORAGE_KEY) {
    applyTheme(event.newValue === "dark" ? "dark" : "light");
  }
};

const subscribe = (listener) => {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
};

export const useTheme = () => {
  const theme = useSyncExternalStore(subscribe, getTheme);
  return {
    theme,
    isDark: theme === "dark",
    toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
  };
};
