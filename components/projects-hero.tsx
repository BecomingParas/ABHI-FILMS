"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const featuredProjects = [
  {
    id: 1,
    image: "/images/screenshot-202025-11-23-20140850.png",
    alt: "Boxed Water Product",
  },
  {
    id: 2,
    image: "/concert-stage-lights.png",
    alt: "Concert Venue",
  },
  {
    id: 3,
    image: "/luxury-restaurant-interior.png",
    alt: "Restaurant Interior",
  },
  {
    id: 4,
    image: "/dj-setup-neon.jpg",
    alt: "DJ Setup",
  },
  {
    id: 5,
    image: "/fashion-portrait-studio.jpg",
    alt: "Fashion Portrait",
  },
  {
    id: 6,
    image: "/abstract-art-neon.jpg",
    alt: "Abstract Art",
  },
]

const newestProjects = [
  {
    id: 7,
    image: "/modern-architecture-cyan-teal.jpg",
    alt: "Modern Architecture",
  },
  {
    id: 8,
    image: "/smart-watch-hand-dark.jpg",
    alt: "Smart Watch",
  },
  {
    id: 9,
    image: "/sports-car-neon-garage.jpg",
    alt: "Sports Car",
  },
  {
    id: 10,
    image: "/solar-eclipse-dramatic.jpg",
    alt: "Solar Eclipse",
  },
  {
    id: 11,
    image: "/jellyfish-blue-underwater.jpg",
    alt: "Jellyfish",
  },
  {
    id: 12,
    image: "/urban-night-photography.png",
    alt: "Urban Night",
  },
]

export function ProjectsHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Top row moves right to left, accelerates on scroll
  const topRowX = useTransform(scrollYProgress, [0, 1], [0, -400])
  // Bottom row moves left to right, accelerates on scroll
  const bottomRowX = useTransform(scrollYProgress, [0, 1], [0, 400])

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden pt-24">
      {/* Dual Parallax Marquee */}
      <div className="relative py-20 overflow-hidden" style={{ perspective: "1200px" }}>
        {/* Top Row - Featured */}
        <motion.div style={{ x: topRowX, rotateY: -8, rotateX: 5 }} className="flex gap-6 mb-12 will-change-transform">
          <MarqueeRow items={featuredProjects} label="FEATURED" speed={-30} />
        </motion.div>

        {/* Bottom Row - Newest */}
        <motion.div style={{ x: bottomRowX, rotateY: 8, rotateX: -5 }} className="flex gap-6 will-change-transform">
          <MarqueeRow items={newestProjects} label="NEWEST" speed={30} reverse />
        </motion.div>
      </div>
    </div>
  )
}

function MarqueeRow({
  items,
  label,
  speed,
  reverse = false,
}: {
  items: Array<{ id: number; image: string; alt: string }>
  label: string
  speed: number
  reverse?: boolean
}) {
  return (
    <motion.div
      className="flex gap-6 shrink-0"
      animate={{
        x: reverse ? [0, -2000] : [-2000, 0],
      }}
      transition={{
        x: {
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          duration: 40,
          ease: "linear",
        },
      }}
    >
      {[...items, ...items, ...items].map((item, idx) => (
        <div key={`${item.id}-${idx}`} className="flex items-center gap-8 shrink-0">
          <motion.div
            className="relative w-[400px] h-[280px] rounded-lg overflow-hidden border border-white/10 group"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.alt}
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Label between images */}
          <div className="flex items-center gap-3 text-white/80 shrink-0">
            <span className="text-2xl font-bold tracking-wider">{label}</span>
            <span className="text-3xl">*</span>
          </div>
        </div>
      ))}
    </motion.div>
  )
}
