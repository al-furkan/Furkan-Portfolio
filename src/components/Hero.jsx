"use client"
import { useState } from "react"
import { ReactTyped } from "react-typed"

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <section
      id="home"
      className="w-full py-16 md:py-24 lg:py-32 bg-cover bg-no-repeat bg-left-top"
      style={{
        backgroundImage: "url('/img/bg-header.png')",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-4 md:space-y-6 text-center lg:text-left">
            <h3 className="text-[var(--primary)] font-semibold text-lg">
              I'm
            </h3>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
              Furkan
            </h1>

            {/* 🔹 Animated Typed Text */}
            <h2 className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 min-h-[32px]">
              <ReactTyped
                strings={[
                  "Web Designer",
                  "Web Developer",
                  "Frontend Developer",
                  "App Designer",
                  "App Developer",
                ]}
                typeSpeed={60}
                backSpeed={40}
                backDelay={1200}
                loop
              />
            </h2>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pt-6 justify-center lg:justify-start">
              <a
                href="#"
                download
                className="px-6 py-3 bg-[var(--primary)] text-white font-medium rounded-lg shadow-md hover:opacity-90 transition w-full sm:w-auto text-center"
              >
                Download CV
              </a>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[var(--primary)]"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Play Video"
                >
                  <span className="absolute w-full h-full rounded-full bg-[var(--primary)] opacity-75 animate-ping"></span>
                  <span className="relative w-0 h-0 border-l-[14px] sm:border-l-[16px] border-l-white border-t-[9px] sm:border-t-[11px] border-t-transparent border-b-[9px] sm:border-b-[11px] border-b-transparent"></span>
                </button>
                <h5 className="hidden sm:block text-gray-700 dark:text-gray-300">
                  Play Video
                </h5>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/img/profile.png"
              alt="Profile"
              className="w-48 sm:w-64 md:w-72 lg:w-80 xl:w-96 rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </div>

      {/* Modal Video */}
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
            ></iframe>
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
