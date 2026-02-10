"use client"
import { useState, useEffect } from "react"
import Script from "next/script"
import Navbar from "@/components/Navbar"

// Import Components
import Hero from "@/components/Hero"
import About from "@/components/About"
import Skills from "@/components/Skills"
import ProjectsSection from "@/components/ProjectsSection"
import ServicesSection from "@/components/ServicesSection"
import Footer from "@/components/Footer"
import Contact from "@/components/Contact"
import Testimonial from "@/components/Testimonial"
// import About from "@/components/About"
// import Skills from "@/components/Skills"
// import Services from "@/components/Services"
// import Portfolio from "@/components/Portfolio"
// import Testimonials from "@/components/Testimonials"
// import Contact from "@/components/Contact"
// import Footer from "@/components/Footer"

export default function Home() {
  const [darkMode, setDarkMode] = useState(false)
  const [theme, setTheme] = useState("primary") // default theme

  // Theme colors
  const colors = {
    primary: "#6244C5", // purple
    red: "#E63946",
    yellow: "#FBBF24",
    green: "#10B981",
    custom: "#08CB00",
  }

  // Set body class for dark/light mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <div
      className="transition-colors duration-500"
      style={{
        "--primary": colors[theme],
        backgroundColor: darkMode ? "#121212" : "#FFFFFF",
        color: darkMode ? "#FFFFFF" : "#121212",
      }}
    >
      {/* 🔹 Structured Data for SEO */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Furkan",
            url: "https://yourdomain.com",
            jobTitle: "Full Stack Developer",
            knowsAbout: ["MERN Stack", "Next.js", "React", "PHP Laravel", "Figma"],
          }),
        }}
      />

      {/* Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Sections */}
      {/* Hero reacts to theme + darkMode */}
      <Hero darkMode={darkMode} theme={theme} />
    
      <About themeColor={colors[theme]} />

      <Skills themeColor={colors[theme]} />

       <ProjectsSection themeColor={colors[theme]} />

       <ServicesSection themeColor={colors[theme]} />

       <Contact   themeColor={colors[theme]} />

       <Testimonial   themeColor={colors[theme]} />


        <Footer themeColor={colors[theme]} />



      {/* 
   
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer /> */}
    </div>
  )
}
