"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const projects = [
  { id: 1, title: "Neon Nights", category: "Commercial", size: "large", img: "/neon-sign.png" },
  { id: 2, title: "Wild Spirit", category: "Documentary", size: "small", img: "/wild.jpg" },
  { id: 3, title: "Urban Flow", category: "Music Video", size: "small", img: "/urban-cityscape.png" },
  { id: 4, title: "The Union", category: "Wedding", size: "medium", img: "/outdoor-wedding-celebration.png" },
  { id: 5, title: "Tech Future", category: "Product", size: "medium", img: "/interconnected-tech.png" },
  { id: 6, title: "Ocean Depth", category: "Nature", size: "large", img: "/vast-blue-ocean.png" },
]

export function ShowcaseGallery() {
  return (
    <section id="projects" className="py-24 px-4 md:px-8 bg-black">
      <div className="container mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative group overflow-hidden rounded-sm bg-gray-900 ${
                project.size === "large" ? "md:row-span-2" : "md:row-span-1"
              }`}
            >
              <Image
                src={project.img || "/placeholder.svg"}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-40"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-lime-accent text-sm font-bold uppercase tracking-wider mb-1">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a href="#" className="text-lime-accent font-medium">
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  )
}
