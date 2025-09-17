"use client"
import { useState } from "react"

export default function Skills() {
  const [activeTab, setActiveTab] = useState("experience")

  const skillList = [
    { name: "HTML", percent: 95, color: "bg-purple-600" },
    { name: "CSS", percent: 85, color: "bg-yellow-500" },
    { name: "PHP", percent: 90, color: "bg-red-600" },
    { name: "JavaScript", percent: 90, color: "bg-green-500" },
    { name: "Next.js", percent: 95, color: "bg-gray-800" },
    { name: "WordPress", percent: 85, color: "bg-blue-500" },
  ]

  const experience = [
    { title: "UI Designer", year: "2020 - 2023", company: "Apex Software Inc" },
    { title: "Product Designer", year: "2021 - 2024", company: "Apex Software Inc" },
    { title: "Web Designer", year: "2022 - 2025", company: "Apex Software Inc" },
    { title: "Apps Designer", year: "2023 - 2025", company: "Apex Software Inc" },
  ]

  const education = [
    { title: "UI Design Course", year: "2018 - 2019", institute: "Cambridge University" },
    { title: "iOS Development", year: "2019 - 2020", institute: "Cambridge University" },
    { title: "Web Design", year: "2020 - 2021", institute: "Cambridge University" },
    { title: "Apps Design", year: "2021 - 2022", institute: "Cambridge University" },
  ]

  return (
    <section id="skills" className="py-16 md:py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10">
          
          {/* Left Side: Skills */}
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Skills & Experience
            </h2>
            <p className="mb-6 text-gray-700 dark:text-gray-300">
              Passionate about building responsive, scalable and user-friendly web
              applications using modern technologies.
            </p>

            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">My Skills</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {skillList.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                    <span className="font-medium text-gray-600 dark:text-gray-400">{skill.percent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div
                      className={`${skill.color} h-3 rounded-full transition-all`}
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Experience / Education */}
          <div>
            {/* Tabs */}
            <div className="flex border-2 border-purple-600 rounded-lg overflow-hidden mb-6">
              <button
                onClick={() => setActiveTab("experience")}
                className={`w-1/2 py-3 text-lg font-medium transition ${
                  activeTab === "experience"
                    ? "bg-[var(--primary)] text-white"
                    : "bg-transparent text-gray-700 dark:text-gray-300"
                }`}
              >
                Experience
              </button>
              <button
                onClick={() => setActiveTab("education")}
                className={`w-1/2 py-3 text-lg font-medium transition ${
                  activeTab === "education"
                    ? "bg-[var(--primary)] text-white"
                    : "bg-transparent text-gray-700 dark:text-gray-300"
                }`}
              >
                Education
              </button>
            </div>

            {/* Tab Content */}
            <div className="grid md:grid-cols-2 gap-6">
              {(activeTab === "experience" ? experience : education).map((item, i) => (
                <div key={i} className="p-4 border-l-4 border-purple-600">
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{item.title}</h4>
                  <p className="text-[var(--primary)] font-medium">{item.year}</p>
                  <p className="text-gray-700 dark:text-gray-400">{item.company || item.institute}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
