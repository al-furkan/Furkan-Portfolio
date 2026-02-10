"use client"
import { useState } from "react"
import { ReactTyped } from "react-typed"

export default function Hero({ darkMode, theme }) {
  const [videoOpen, setVideoOpen] = useState(false)

  // Map theme to hero background
  const backgrounds = {
    primary: "/bg/bg-header-dark.png",
    red: "/bg/bg-header-red.png",
    yellow: "/bg/bg-header-yellow.png",
    green: "/bg/bg-header-green.png",
    custom: "/bg/bg-header-custom.png",
    dark: "/bg/bg-header.png",
  }

  // Map theme to profile image
  const profiles = {
    primary: "/myimg/remote-web-developer-nextjs-mern-php-laravel-md-al-furkan.png",
    red: "/myimg/remote-web-developer-nextjs-mern-php-laravel-md-al-furkan.png",
    yellow: "/myimg/remote-web-developer-nextjs-mern-php-laravel-md-al-furkan.png",
    green: "/myimg/remote-web-developer-nextjs-mern-php-laravel-md-al-furkan.png",
    custom: "/myimg/remote-web-developer-nextjs-mern-php-laravel-md-al-furkan.png",
    dark: "/myimg/remote-web-developer-nextjs-mern-php-laravel-md-al-furkan.png",
  }

  // Determine current background & profile image
  let heroBg = backgrounds.primary
  let profileImg = profiles.primary
  let textColor = "text-black"

  if (darkMode) {
    heroBg = backgrounds.dark
    profileImg = profiles.dark
   textColor = theme === "dark" ? "text-white" : "text-black"
  } else if (theme && backgrounds[theme]) {
    heroBg = backgrounds[theme]
    profileImg = profiles[theme]
    textColor = theme === "dark" ? "text-white" : "text-black"
  }

  return (
    <section
      id="home"
      className={`w-full h-screen py-16 md:py-24 lg:py-32 bg-cover bg-no-repeat bg-center `}
      style={{ backgroundImage: `url('${heroBg}')` }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className={`space-y-6 text-center lg:text-left ${textColor}`}>
            <h3 className={`font-semibold text-2xl`}>I'm</h3>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold ${textColor}`}>Furkan</h1>
            <h2 className={`text-2xl sm:text-4xl md:text-6xl font-semibold ${textColor}`}>
              <ReactTyped
                strings={["Web Designer", "Web Developer", "Frontend Developer", "App Designer", "App Developer"]}
                typeSpeed={60}
                backSpeed={40}
                backDelay={1200}
                loop
              />
            </h2>
          </div>

          {/* Right */}
          <div className="flex justify-center lg:justify-end">
            <img
              src={profileImg}
              alt="Profile"
              className="w-48 sm:w-64 md:w-72 lg:w-80 xl:w-96 rounded-lg shadow-lg object-cover transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* Optional Modal Video */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 px-4">
          <div className="relative w-full max-w-3xl">
            <iframe
              className="w-full h-60 sm:h-72 md:h-96 rounded-lg"
              src="https://www.youtube.com/embed/DWRcNpR6Kdc?autoplay=1"
              title="YouTube video"
              frameBorder="0"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
            <button
              className="absolute -top-10 right-0 sm:-top-8 sm:-right-8 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center"
              onClick={() => setVideoOpen(false)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
