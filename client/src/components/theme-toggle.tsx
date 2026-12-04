import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Initialize theme based on system preference or stored preference
  useEffect(() => {
    // Check for stored preference
    let storedTheme: "light" | "dark" | null = null;
    try { const saved = localStorage.getItem("portfolio3.theme"); if (saved === "light" || saved === "dark") storedTheme = saved; } catch { /* Use the system theme. */ }

    // If no stored preference, check system preference
    if (!storedTheme) {
      const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      setTheme(systemPreference);
      storedTheme = systemPreference;
      try { localStorage.setItem("portfolio3.theme", systemPreference); } catch { /* Theme remains usable. */ }
    } else {
      setTheme(storedTheme);
    }

    // Apply theme to document
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    try { localStorage.setItem("portfolio3.theme", newTheme); } catch { /* Theme remains usable. */ }
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {theme === "light" ? (
        <Moon className="h-5 w-5 text-foreground" />
      ) : (
        <Sun className="h-5 w-5 text-foreground" />
      )}
    </button>
  );
}
