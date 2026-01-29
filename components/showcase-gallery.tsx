"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"

type ProjectSize = "large" | "medium" | "small" | "medium-tall" | "wide"

interface Project {
  id: number
  title: string
  category: string
  size: ProjectSize
  img: string
}

const projects: Project[] = [
  { id: 1, title: "Neon Nights", category: "Commercial", size: "large", img: "/neon-sign.png" },
  { id: 2, title: "Wild Spirit", category: "Documentary", size: "medium", img: "/wild.jpg" },
  { id: 3, title: "Urban Flow", category: "Music Video", size: "medium-tall", img: "/urban-cityscape.png" },
  { id: 4, title: "The Union", category: "Wedding", size: "wide", img: "/outdoor-wedding-celebration.png" },
  { id: 5, title: "Tech Future", category: "Product", size: "small", img: "/interconnected-tech.png" },
  { id: 6, title: "Ocean Depth", category: "Nature", size: "medium", img: "/vast-blue-ocean.png" },
  { id: 7, title: "Mystic Moon", category: "Nature", size: "medium", img: "/night-moon.png" },
  { id: 8, title: "Feline Gaze", category: "Portrait", size: "small", img: "/cat-eye.png" },
  { id: 9, title: "Modern Lounge", category: "Architecture", size: "medium", img: "/modern-bar.png" },
]

export function ShowcaseGallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const sizeClasses: Record<ProjectSize, string> = {
    large: "md:col-span-2 md:row-span-2",
    medium: "md:col-span-1 md:row-span-1",
    small: "md:col-span-1 md:row-span-1",
    "medium-tall": "md:col-span-1 md:row-span-2",
    wide: "md:col-span-2 md:row-span-1",
  }

  return (
    <section id="projects" className="py-24 px-4 md:px-8 bg-black" ref={containerRef}>
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">Selected Works</h2>
          <a href="#" className="hidden md:flex items-center gap-2 text-lime-accent hover:underline underline-offset-4">
            View All Projects →
          </a>
        </motion.div>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px]">
          {projects.map((project, i) => {
            const y = useTransform(scrollYProgress, [0, 1], [0, 20])
            const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 1])

            return (
              <motion.div
                key={project.id}
                style={{ y, scale }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
                transition={{ duration: 0.6, delay: i * 0.05, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                className={`relative group overflow-hidden rounded-xl bg-gray-900 ${sizeClasses[project.size]}`}
              >
                {/* Parallax Image */}
                <motion.div className="absolute inset-0" style={{ y: useTransform(scrollYProgress, [0, 1], [0, -20]) }}>
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={i < 3}
                  />
                </motion.div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-lime-accent text-xs md:text-sm font-bold uppercase tracking-wider mb-1 md:mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-lg md:text-2xl font-bold text-white leading-tight">{project.title}</h3>
                </div>

                {/* Hover Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-lime-accent/30 rounded-xl transition-all duration-500 pointer-events-none" />
              </motion.div>
            )
          })}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a href="#" className="text-lime-accent font-medium hover:underline underline-offset-4">
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  )
}
