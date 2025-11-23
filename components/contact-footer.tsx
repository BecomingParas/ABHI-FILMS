"use client"

import { motion } from "framer-motion"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-tighter"
            >
              Let's create <br /> <span className="text-lime-accent">Something</span> <br /> Iconic.
            </motion.h2>
          </div>
          <div className="flex flex-col justify-end">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 uppercase tracking-wider">Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-gray-700 focus:border-lime-accent py-2 outline-none text-white transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400 uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-gray-700 focus:border-lime-accent py-2 outline-none text-white transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 uppercase tracking-wider">Message</label>
                <textarea
                  className="w-full bg-transparent border-b border-gray-700 focus:border-lime-accent py-2 outline-none text-white min-h-[100px] resize-none transition-colors"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button className="bg-lime-accent text-black px-8 py-3 font-bold uppercase tracking-wider hover:bg-white transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Big Footer Logo */}
        <div className="w-full overflow-hidden mb-12">
          <h1 className="text-[12vw] font-bold text-center leading-none text-white/5 uppercase select-none">
            ABHI FILMS
          </h1>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-900 pt-8 gap-6">
          <div className="text-gray-500 text-sm">© 2025 ABHI FILMS. All rights reserved.</div>

          <div className="flex items-center gap-6">
            {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="text-gray-400 hover:text-lime-accent transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
