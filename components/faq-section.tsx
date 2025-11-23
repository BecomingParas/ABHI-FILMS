"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"

export function FaqSection() {
  return (
    <section className="py-24 px-4 bg-black">
      <div className="container mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          Frequently Asked Questions
        </motion.h2>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {[
            {
              q: "What is your pricing like?",
              a: "Every project is unique. We offer custom packages tailored to your specific needs, whether it's a wedding, commercial, or documentary. Contact us for a personalized quote.",
            },
            {
              q: "What is the booking process like?",
              a: "We start with a consultation to understand your vision. Once we align on the scope, we require a deposit to secure your date. We then move into pre-production planning.",
            },
            {
              q: "How do we prepare for a photography session?",
              a: "We provide a detailed guide on wardrobe, location selection, and mood boards. We'll work closely with you to ensure everything is ready for the big day.",
            },
            {
              q: "Do you travel for destination shoots?",
              a: "We love traveling and have experience shooting in various locations worldwide. Travel fees are calculated based on the location.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <AccordionItem value={`item-${i}`} className="border-gray-800 bg-gray-900/30 px-6 rounded-lg">
                <AccordionTrigger className="text-lg font-medium hover:text-lime-accent transition-colors text-left">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 leading-relaxed pb-4">{item.a}</AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
