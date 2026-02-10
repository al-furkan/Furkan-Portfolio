import "./globals.css"
import { ThemeProvider } from "@/context/ThemeContext"

export const metadata = {
  title: "Furkan | Full Stack Developer | MERN | Next.js | PHP Laravel | Figma Expert",
  description:
    "I am Furkan, a Full Stack Developer specializing in MERN Stack, Next.js, PHP Laravel, and UI/UX design with Figma. I build modern, scalable, and SEO-friendly web applications.",
  keywords: [
    "Furkan",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "PHP Laravel Developer",
    "Figma Expert",
    "Web Developer Portfolio",
    "Frontend Developer",
    "Backend Developer",
    "Software Engineer",
  ],
  openGraph: {
    title: "Furkan | Full Stack & MERN Stack Developer",
    description:
      "Portfolio of Furkan, Full Stack Developer skilled in MERN Stack, Next.js, PHP Laravel, and Figma design.",
    url: "https://yourdomain.com",
    siteName: "Furkan Portfolio",
    images: [
      {
        url: "https://yourdomain.com/og-image.jpg", // 👈 add portfolio banner/cover image
        width: 1200,
        height: 630,
        alt: "Furkan Portfolio - Full Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furkan | Full Stack & MERN Stack Developer",
    description:
      "Furkan - Full Stack Developer | MERN Stack | Next.js | PHP Laravel | Figma Expert",
    images: ["https://yourdomain.com/og-image.jpg"],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-white">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
