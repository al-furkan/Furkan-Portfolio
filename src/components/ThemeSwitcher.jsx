"use client"
import { useTheme } from "@/context/ThemeContext"

const themes = [
  { name: "Light", value: "theme-light" },
  { name: "Dark", value: "theme-dark" },
  { name: "Green", value: "theme-green" },
  { name: "Yellow", value: "theme-yellow" },
  { name: "Red", value: "theme-red" },
  { name: "Orange", value: "theme-orange" },
  { name: "#08CB00", value: "theme-08cb00" },
]

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex gap-2 flex-wrap p-2">
      {themes.map((t) => (
        <button
          key={t.value}
          onClick={() => setTheme(t.value)}
          className={`px-3 py-1 rounded-lg border ${
            theme === t.value ? "bg-[var(--primary)] text-white" : "bg-[var(--light)] text-[var(--dark)]"
          }`}
        >
          {t.name}
        </button>
      ))}
    </div>
  )
}
