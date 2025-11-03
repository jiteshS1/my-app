"use client";

import { useTheme } from "../../app/context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 mt-4 rounded bg-gray-800 text-white dark:bg-yellow-400 dark:text-black"
    >
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}
