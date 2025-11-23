"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const services = [
  {
    id: "01",
    title: "Weddings",
    description:
      "We'll turn your wedding day into a timeless love story, frame by frame, capturing every emotion and detail.",
  },
  {
    id: "02",
    title: "Product",
    description:
      "Showcasing your products with captivating detail and cinematic lighting that elevates your brand identity.",
  },
  {
    id: "03",
    title: "Events",
    description:
      "We'll turn every event into a memorable story, highlighting the energy and atmosphere of the occasion.",
  },
  {
    id: "04",
    title: "Commercial",
    description:
      "High-end commercial production that engages audiences and drives action through powerful storytelling.",
  },
  {
    id: "05",
    title: "Real Estate",
    description: "Immersive tours and cinematic walkthroughs that showcase properties in their best light.",
  },
]

export function ServicesSection() {
  const [activeService, setActiveService] = useState<string | null>("01")

  return (
    <section id="about" className="py-24 px-4 md:px-8 bg-black">
      <div className="container mx-auto flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/3">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold uppercase mb-6 sticky top-24"
          >
            Photography <span className="text-lime-accent">&</span> <br /> Filmmaking
          </motion.h2>
        </div>

        <div className="w-full md:w-2/3 flex flex-col">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-b border-white/10"
              onMouseEnter={() => setActiveService(service.id)}
            >
              <div
                className={`py-8 cursor-pointer group transition-colors duration-300 ${
                  activeService === service.id ? "text-lime-accent" : "text-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl md:text-4xl font-bold">{service.title}</h3>
                  <span className="text-sm md:text-base opacity-50 group-hover:opacity-100 transition-opacity">
                    {activeService === service.id ? <Minus /> : <Plus />}
                  </span>
                </div>
                <motion.div
                  initial={false}
                  animate={{
                    height: activeService === service.id ? "auto" : 0,
                    opacity: activeService === service.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="pt-4 text-gray-400 text-lg md:w-3/4">{service.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
