import { useEffect, useState } from "react";
import { Moon, Palette, Sun } from "lucide-react";

/**
 * Light / dark / multi-colour. The choice is saved, and index.html applies it
 * before first paint so the page never flashes the wrong theme.
 */

export type Theme = "light" | "dark" | "multi";

const themes: { id: Theme; label: string; Icon: typeof Sun }[] = [
  { id: "light", label: "Light mode", Icon: Sun },
  { id: "dark", label: "Dark mode", Icon: Moon },
  { id: "multi", label: "Multi-colour mode", Icon: Palette },
];

const current = (): Theme => {
  if (typeof document === "undefined") return "light";
  const c = document.documentElement.classList;
  return c.contains("dark") ? "dark" : c.contains("multi") ? "multi" : "light";
};

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  // Start from light so server HTML and the first client render match, then sync.
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    setTheme(current());
  }, []);

  const pick = (t: Theme) => {
    const c = document.documentElement.classList;
    c.remove("dark", "multi");
    if (t !== "light") c.add(t);
    try {
      localStorage.setItem("theme", t);
    } catch {
      /* private mode: just don't remember */
    }
    setTheme(t);
  };

  return (
    <div role="group" aria-label="Colour theme" className={`flex items-center border border-border ${className}`}>
      {themes.map(({ id, label, Icon }) => {
        const on = theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => pick(id)}
            aria-label={label}
            aria-pressed={on}
            title={label}
            className={`flex h-7 w-7 items-center justify-center transition-colors ${
              on ? "bg-foreground text-background" : "text-neutral-400 hover:text-hot"
            }`}
          >
            <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
