import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const shouldBeDark = savedTheme ? savedTheme === "dark" : true;

    document.documentElement.classList.toggle("dark", shouldBeDark);
    localStorage.setItem("theme", shouldBeDark ? "dark" : "light");
    setIsDarkMode(shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const nextDarkMode = !isDarkMode;

    document.documentElement.classList.toggle("dark", nextDarkMode);
    localStorage.setItem("theme", nextDarkMode ? "dark" : "light");
    setIsDarkMode(nextDarkMode);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "fixed top-4 right-4 md:top-5 md:right-6 z-50",
        "p-2.5 rounded-full cursor-pointer",
        "backdrop-blur-xl border border-white/10",
        "bg-white/60 dark:bg-black/40",
        "shadow-lg shadow-black/10 dark:shadow-black/40",
        "hover:scale-110 active:scale-95",
        "transition-all duration-300 ease-out",
      )}
    >
      {isDarkMode ? (
        <Sun className="h-5 w-5 text-yellow-300" />
      ) : (
        <Moon className="h-5 w-5 text-blue-900" />
      )}
    </button>
  );
};