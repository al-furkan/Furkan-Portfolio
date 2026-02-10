"use client";

import {
  FaArrowUp,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaDribbble,
  FaBehance,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + Name */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <img
              src="/logo.png" // place your logo inside public/logo.png
              alt="Furkan Logo"
              className="w-12 h-12 rounded-full border-2 border-gray-600"
            />
            <h2 className="text-xl font-bold text-white">Furkan</h2>
            <p className="text-sm text-gray-400">
              Full-Stack Developer & Designer
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col text-center md:text-left gap-2">
            <h3 className="text-white font-semibold text-lg mb-2">
              Quick Links
            </h3>
            <a href="#about" className="hover:text-white transition text-sm">
              About
            </a>
            <a href="#projects" className="hover:text-white transition text-sm">
              Projects
            </a>
            <a href="#services" className="hover:text-white transition text-sm">
              Services
            </a>
            <a href="#contact" className="hover:text-white transition text-sm">
              Contact
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="text-white font-semibold text-lg mb-2">
              Contact Info
            </h3>
            <p className="flex items-center gap-2 text-sm">
              <FaEnvelope className="text-indigo-500" />{" "}
              <a
                href="mailto:furkan@example.com"
                className="hover:text-white transition"
              >
                furkan@example.com
              </a>
            </p>
            <p className="flex items-center gap-2 text-sm">
              <FaPhone className="text-indigo-500" />{" "}
              <a href="tel:+880123456789" className="hover:text-white transition">
                +880 123 456 789
              </a>
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <h3 className="text-white font-semibold text-lg mb-2">Connect</h3>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/yourgithub"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-700 hover:shadow-lg hover:shadow-gray-500/40 transition"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/yourlinkedin"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0077B5] hover:shadow-lg hover:shadow-[#0077B5]/50 transition"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://twitter.com/yourtwitter"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1DA1F2] hover:shadow-lg hover:shadow-[#1DA1F2]/50 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://facebook.com/yourfacebook"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1877F2] hover:shadow-lg hover:shadow-[#1877F2]/50 transition"
              >
                <FaFacebook />
              </a>
              <a
                href="https://instagram.com/yourinstagram"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 hover:shadow-lg hover:shadow-pink-400/40 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://youtube.com/youryoutube"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#FF0000] hover:shadow-lg hover:shadow-[#FF0000]/50 transition"
              >
                <FaYoutube />
              </a>
              <a
                href="https://dribbble.com/yourdribbble"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#EA4C89] hover:shadow-lg hover:shadow-[#EA4C89]/50 transition"
              >
                <FaDribbble />
              </a>
              <a
                href="https://behance.net/yourbehance"
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1769FF] hover:shadow-lg hover:shadow-[#1769FF]/50 transition"
              >
                <FaBehance />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Furkan. All rights reserved.</p>
          <p>
            Designed & Built with ❤️ by{" "}
            <span className="text-white font-medium">Furkan</span>
          </p>
        </div>
      </div>

      {/* Back to Top */}
      <a
        href="#"
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition"
      >
        <FaArrowUp className="text-lg" />
      </a>
    </footer>
  );
}
