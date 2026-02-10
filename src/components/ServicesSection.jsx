"use client";

import { motion } from "framer-motion";
import { FaCropAlt, FaCodeBranch, FaCode, FaLaptopCode } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Creative Design",
    price: "$199",
    desc: "Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.",
    icon: <FaCropAlt className="text-3xl text-gray-800" />,
  },
  {
    id: 2,
    title: "Graphic Design",
    price: "$199",
    desc: "Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.",
    icon: <FaCodeBranch className="text-3xl text-gray-800" />,
  },
  {
    id: 3,
    title: "Web Design",
    price: "$199",
    desc: "Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.",
    icon: <FaCode className="text-3xl text-gray-800" />,
  },
  {
    id: 4,
    title: "UI/UX Design",
    price: "$199",
    desc: "Stet lorem dolor diam amet vero eos. No stet est diam amet diam ipsum. Clita dolor duo clita sit sed sit dolor eos.",
    icon: <FaLaptopCode className="text-3xl text-gray-800" />,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-12">
          <h1 className="text-4xl font-bold">My Services</h1>
          <a
            href="#contact"
            className="mt-6 lg:mt-0 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
          >
            Hire Me
          </a>
        </div>

        {/* Service Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl shadow p-6 flex flex-col sm:flex-row items-start"
            >
              {/* Icon Background */}
              <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gray-100 flex-shrink-0 mb-4 sm:mb-0">
                {service.icon}
              </div>

              {/* Content */}
              <div className="sm:ml-6">
                <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                <h6 className="text-md mb-3">
                  Start from{" "}
                  <span className="text-indigo-600 font-semibold">
                    {service.price}
                  </span>
                </h6>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
