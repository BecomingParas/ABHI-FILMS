"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Search } from "lucide-react"

const allProjects = [
  {
    id: 1,
    title: "Moonlight Festival 2024",
    category: "Event Photography",
    image: "/outdoor-festival-sunset.jpg",
  },
  {
    id: 2,
    title: "Urban Architecture",
    category: "Commercial",
    image: "/modern-architecture-building.png",
  },
  {
    id: 3,
    title: "Wildlife Close-ups",
    category: "Nature",
    image: "/wild-cat-eye-closeup.jpg",
  },
  {
    id: 4,
    title: "Fashion Editorial",
    category: "Portrait",
    image: "/fashion-model-portrait.png",
  },
  {
    id: 5,
    title: "Product Launch",
    category: "Product Photography",
    image: "/minimalist-product-shot.png",
  },
  {
    id: 6,
    title: "Luxury Interiors",
    category: "Real Estate",
    image: "/luxury-interior.png",
  },
]

export function ProjectsGrid() {
  return (
    <section className="relative px-6 md:px-12 lg:px-20 py-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <motion.h2
          className="text-5xl md:text-7xl font-bold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          ALL PROJECTS
        </motion.h2>

        <motion.button
          className="p-3 rounded-full border border-white/20 hover:border-lime-accent hover:text-lime-accent transition-colors"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
        >
          <Search className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-white/10 cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-lime-accent text-sm font-medium mb-2">{project.category}</span>
              <h3 className="text-2xl font-bold">{project.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
