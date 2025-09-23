"use client"
import { Sun, Moon, Home, User, Layers, Briefcase, Grid, MessageCircle } from "lucide-react"

export default function Navbar({ darkMode, setDarkMode, theme, setTheme }) {
  const themes = ["primary", "red", "yellow", "green", "custom"]

  const themeColors = {
    primary: "#c55e44ff",
    red: "#E63946",
    yellow: "#FBBF24",
    green: "#10B981",
    custom: "#08CB00",
  }

  // Determine navbar background
  const navbarBg = darkMode ? "#1F2937" : themeColors[theme] || "#6244C5"

  // Determine font color
  const fontColor = darkMode || theme === "red" || theme === "green" ? "text-white" : "text-black"

  return (
    <nav
      className={`w-full shadow-md sticky top-0 z-50 transition-colors duration-500 ${fontColor}`}
      style={{ backgroundColor: navbarBg }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center py-4 md:py-6">
        {/* Logo */}
        <h1 className={`text-xl md:text-2xl font-bold ${fontColor}`}>
          <a href="#home">Furkan.dev</a>
        </h1>

        {/* Nav Links */}
        <ul className={`flex gap-4 md:gap-6 font-medium items-center ${fontColor}`}>
          {[
            { href: "#home", label: "Home", icon: Home },
            { href: "#about", label: "About", icon: User },
            { href: "#skills", label: "Skills", icon: Layers },
            { href: "#services", label: "Services", icon: Briefcase },
            { href: "#portfolio", label: "Portfolio", icon: Grid },
            { href: "#contact", label: "Contact", icon: MessageCircle },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`flex flex-col items-center md:flex-row md:gap-1 hover:opacity-90 ${fontColor}`}
              >
                <item.icon size={22} />
                <span className="hidden md:inline">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Dark/Light + Theme Buttons */}
        <div className="flex items-center gap-3 ml-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-white dark:bg-gray-700"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <div className="hidden md:flex gap-2">
            {themes.map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className="w-5 h-5 rounded-full border border-white"
                style={{ backgroundColor: themeColors[t] }}
              />
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
