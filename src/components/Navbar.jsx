"use client"
import { Sun, Moon, Home, User, Layers, Briefcase, Grid, MessageCircle } from "lucide-react"

export default function Navbar({ darkMode, setDarkMode, theme, setTheme }) {
  const themes = ["primary", "red", "yellow", "green", "custom"]

  const themeColors = {
    primary: "#6244C5",
    red: "#E63946",
    yellow: "#FBBF24",
    green: "#10B981",
    custom: "#08CB00",
  }

  // Navbar background (depends on theme + dark mode)
  const navbarBg = darkMode
    ? "#1F2937" // gray-800
    : themeColors[theme] || "#FFFFFF"

  return (
    <nav
      className="w-full shadow-md sticky top-0 z-50 transition-colors duration-500"
      style={{ backgroundColor: navbarBg }}
      aria-label="Main Navigation"
    >
      <div className="container mx-auto px-4 flex justify-between items-center py-4 md:py-6">
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold text-white">
          <a href="#home" title="Furkan Dev Home">Furkan.dev</a>
        </h1>

        {/* Navigation Links */}
        <ul className="flex gap-4 md:gap-6 font-medium items-center" role="menubar">
          {[
            { href: "#home", label: "Home", icon: Home },
            { href: "#about", label: "About", icon: User },
            { href: "#skills", label: "Skills", icon: Layers },
            { href: "#services", label: "Services", icon: Briefcase },
            { href: "#portfolio", label: "Portfolio", icon: Grid },
            { href: "#contact", label: "Contact", icon: MessageCircle },
          ].map((item) => (
            <li key={item.href} className="flex flex-col items-center md:flex-row md:gap-1" role="none">
              <a
                href={item.href}
                className="flex flex-col items-center md:flex-row md:gap-1 text-white hover:opacity-90"
                title={item.label}
                role="menuitem"
              >
                <item.icon size={24} aria-hidden="true" />
                <span className="hidden md:inline text-sm md:text-base">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Dark/Light + Theme Selector */}
        <div className="flex items-center gap-3 ml-2">
          {/* Dark/Light Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-white dark:bg-gray-700"
            aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Theme Selector */}
          <div className="hidden md:flex gap-2" aria-label="Select Theme">
            {themes.map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className="w-5 h-5 rounded-full border border-white"
                style={{ backgroundColor: themeColors[t] || "#000" }}
                aria-label={`Set ${t} theme`}
              />
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
