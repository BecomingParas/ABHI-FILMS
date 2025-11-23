"use client"

import { motion } from "framer-motion"

export function Marquee() {
  return (
    <div className="w-full py-8 bg-black border-y border-white/5 overflow-hidden flex relative z-10">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          duration: 20,
        }}
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-16 px-8">
            <span className="text-4xl md:text-6xl font-bold text-transparent stroke-text uppercase opacity-30">
              Cinematic Weddings
            </span>
            <span className="text-4xl md:text-6xl font-bold text-white uppercase">•</span>
            <span className="text-4xl md:text-6xl font-bold text-transparent stroke-text uppercase opacity-30">
              Epic Commercials
            </span>
            <span className="text-4xl md:text-6xl font-bold text-white uppercase">•</span>
            <span className="text-4xl md:text-6xl font-bold text-transparent stroke-text uppercase opacity-30">
              Timeless Documentaries
            </span>
            <span className="text-4xl md:text-6xl font-bold text-white uppercase">•</span>
            <span className="text-4xl md:text-6xl font-bold text-transparent stroke-text uppercase opacity-30">
              Creative Storytelling
            </span>
            <span className="text-4xl md:text-6xl font-bold text-white uppercase">•</span>
          </div>
        ))}
      </motion.div>
      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </div>
  )
}
