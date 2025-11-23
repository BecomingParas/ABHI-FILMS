"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Quote } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const testimonials = [
  {
    name: "Jessica Miller",
    role: "Bride",
    quote:
      "We were initially hesitant about hiring a videographer, but ABHI FILMS put us completely at ease. Their storytelling is incredible, capturing genuine smiles and playful moments.",
    img: "/portrait-1.png",
  },
  {
    name: "David Lee",
    role: "Marketing Director",
    quote:
      "Working with them for our rebranding was a game-changer. Their team understood our vision perfectly and translated it into captivating visuals that truly stand out.",
    img: "/portrait-2.png",
  },
  {
    name: "Lisa Rodriguez",
    role: "CEO, TechStart",
    quote:
      "It wasn't just about taking headshots; it was about crafting a professional yet approachable image that perfectly aligns with our brand values.",
    img: "/portrait-3.png",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-lime-accent/50 to-transparent" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-lime-accent text-sm font-bold uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4">Trusted By</h2>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {testimonials.map((t, i) => (
              <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3 pl-6">
                <motion.div
                  className="bg-gray-900/50 border border-white/5 p-8 rounded-xl h-full flex flex-col relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Quote className="text-lime-accent/20 w-12 h-12 absolute top-6 right-6" />
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-lime-accent/30">
                      <Image src={t.img || "/placeholder.svg"} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{t.name}</h4>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed text-sm">"{t.quote}"</p>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-4 mt-8">
            <CarouselPrevious className="relative static translate-y-0 bg-transparent border-white/20 hover:bg-lime-accent hover:text-black hover:border-lime-accent transition-colors" />
            <CarouselNext className="relative static translate-y-0 bg-transparent border-white/20 hover:bg-lime-accent hover:text-black hover:border-lime-accent transition-colors" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
