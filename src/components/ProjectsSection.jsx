"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// Filter categories
const filters = [
  { label: "All Projects", value: "*" },
  { label: "UI/UX Design", value: "first" },
  { label: "Graphic Design", value: "second" },
];

// Project list
const projects = [
  { id: 1, category: "first", img: "/img/project-1.jpg" },
  { id: 2, category: "second", img: "/img/project-2.jpg" },
  { id: 3, category: "first", img: "/img/project-3.jpg" },
  { id: 4, category: "second", img: "/img/project-4.jpg" },
  { id: 5, category: "first", img: "/img/project-5.jpg" },
  { id: 6, category: "second", img: "/img/project-6.jpg" },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("*");

  // Filtered projects
  const filteredProjects =
    activeFilter === "*"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-12">
          <h1 className="text-4xl font-bold">My Projects</h1>

          {/* Filters */}
          <ul className="flex space-x-6 mt-6 lg:mt-0">
            {filters.map((f) => (
              <li
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`cursor-pointer font-medium border-b-2 transition 
                  ${
                    activeFilter === f.value
                      ? "text-indigo-600 border-indigo-600"
                      : "text-[var(--primary)] border-transparent hover:text-indigo-600 hover:border-indigo-600"
                  }`}
              >
                {f.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-2xl overflow-hidden shadow-lg group"
            >
              {/* Project Image */}
              <Image
                src={project.img}
                alt="Project"
                width={600}
                height={400}
                className="object-cover w-full h-64"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 bg-indigo-700/90 flex items-end justify-start p-10 opacity-0
                           group-hover:opacity-100 group-hover:p-6 transition-all duration-500"
              >
                <div className="flex gap-3">
                  <a
                    href={project.img}
                    target="_blank"
                    className="p-3 rounded-full bg-white/20 hover:bg-white/40 text-white"
                  >
                    👁
                  </a>
                  <a
                    href="#"
                    className="p-3 rounded-full bg-white/20 hover:bg-white/40 text-white"
                  >
                    🔗
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
