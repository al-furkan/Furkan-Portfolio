"use client";

import { FaTwitter, FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto py-16 px-6">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 md:mb-0">
          Let&apos;s Work Together
        </h1>
        <a
          href="#"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Say Hello
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left - Info */}
        <div>
          <p className="text-gray-600 mb-2">My office:</p>
          <h3 className="text-lg font-bold mb-4">123 Street, New York, USA</h3>
          <hr className="border-gray-300 mb-4" />

          <p className="text-gray-600 mb-2">Call me:</p>
          <h3 className="text-lg font-bold mb-4">+012 345 6789</h3>
          <hr className="border-gray-300 mb-4" />

          <p className="text-gray-600 mb-2">Mail me:</p>
          <h3 className="text-lg font-bold mb-4">info@example.com</h3>
          <hr className="border-gray-300 mb-4" />

          <p className="text-gray-600 mb-2">Follow me:</p>
          <div className="flex gap-3 mt-3">
            <a
              href="#"
              className="bg-indigo-600 text-white p-3 rounded-md hover:bg-indigo-700 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-indigo-600 text-white p-3 rounded-md hover:bg-indigo-700 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-indigo-600 text-white p-3 rounded-md hover:bg-indigo-700 transition"
            >
              <FaYoutube />
            </a>
            <a
              href="#"
              className="bg-indigo-600 text-white p-3 rounded-md hover:bg-indigo-700 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Right - Form */}
        <div>
          <p className="text-gray-500 mb-6">
            The contact form is currently inactive. You can integrate it with
            <a
              href="https://htmlcodex.com/contact-form"
              target="_blank"
              className="text-indigo-600 underline ml-1"
            >
              Ajax & PHP
            </a>
            .
          </p>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-300"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-300"
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-300"
            />

            <textarea
              placeholder="Message"
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring focus:ring-indigo-300"
            ></textarea>

            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
