"use client"
import { useTheme } from "@/context/ThemeContext"

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()
    return (
        <button className="p-2 rounded border dark:border-gray-700 border-gray-300 dark:text-white" onClick={toggleTheme}>
            {theme === "dark" ? "Enable lightmode" : "Enable darkmode"}
        </button>
    )
}
