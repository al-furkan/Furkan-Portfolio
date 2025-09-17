// src/components/About.jsx
"use client"
import { useEffect, useRef, useState } from "react"

export default function About() {
  const [clients, setClients] = useState(0)
  const [projects, setProjects] = useState(0)
  const clientsRef = useRef(null)
  const projectsRef = useRef(null)
  const animatedRef = useRef(false)

  // animate counters when section is visible
  useEffect(() => {
    const el = clientsRef.current?.closest("section") || null
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true
          // simple counter animation
          const animate = (setter, to, duration = 1200) => {
            const start = performance.now()
            const from = 0
            const tick = (t) => {
              const progress = Math.min((t - start) / duration, 1)
              const value = Math.floor(from + (to - from) * progress)
              setter(value)
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
          }
          animate(setClients, 1234, 1400)
          animate(setProjects, 1234, 1400)
        }
      },
      { threshold: 0.35 }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="about" className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left column */}
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="flex-shrink-0 text-center mr-2">
                {/* large years number, responsive */}
                <h1 className="text-[4.5rem] md:text-[6rem] leading-[0.9] font-extrabold text-[var(--primary)]">
                  15
                </h1>
                <h5 className="tracking-widest text-sm md:text-base">Years</h5>
              </div>

              <h3 className="text-lg md:text-2xl font-semibold leading-tight">
                of working experience as a web designer &amp; developer
              </h3>
            </div>

            <p className="text-gray-700 dark:text-gray-300">
              Stet no et lorem dolor et diam, amet duo ut dolore vero eos. No stet est diam rebum amet diam ipsum.
              Clita clita labore, dolor duo nonumy clita sit at, sed sit sanctus dolor eos.
            </p>

            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0 text-[var(--primary)]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"/>
                </svg>
                Affordable Prices
              </p>
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0 text-[var(--primary)]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"/>
                </svg>
                High Quality Product
              </p>
              <p className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0 text-[var(--primary)]" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"/>
                </svg>
                On Time Project Delivery
              </p>
            </div>

            <a
              href="#"
              className="inline-block mt-3 px-6 py-3 bg-[var(--primary)] text-white font-medium rounded-lg shadow hover:brightness-95 transition"
              title="Read more about Furkan"
            >
              Read More
            </a>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 mb-4">
              <img src="/img/about-1.jpg" alt="About project 1" className="w-full h-40 object-cover rounded" />
              <img src="/img/about-2.jpg" alt="About project 2" className="w-full h-40 object-cover rounded" />
            </div>

            {/* Counters */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <h5 className="border-r pr-3 mr-3 text-sm">Happy Clients</h5>
                  <h2
                    ref={clientsRef}
                    className="text-[var(--primary)] text-3xl md:text-4xl font-bold"
                    aria-live="polite"
                  >
                    {clients.toLocaleString()}
                  </h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Delivering quality solutions to clients across industries.
                </p>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <h5 className="border-r pr-3 mr-3 text-sm">Projects Completed</h5>
                  <h2
                    ref={projectsRef}
                    className="text-[var(--primary)] text-3xl md:text-4xl font-bold"
                    aria-live="polite"
                  >
                    {projects.toLocaleString()}
                  </h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  End-to-end project development and deployment.
                </p>
              </div>
            </div>

            <p className="text-gray-700 dark:text-gray-300">
              Stet no et lorem dolor et diam, amet duo ut dolore vero eos. No stet est diam amet diam ipsum clita labore dolor duo clita.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
