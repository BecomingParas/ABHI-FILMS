"use client";

import { motion } from "framer-motion";
import { ParallaxImages } from "./parallax-image";

export function HeroSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4,
      },
    },
  };

  const item = {
    hidden: { y: 30, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-black pt-32 pb-20">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Radial darkness */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(24, 24, 27, 0.1) 0%, rgba(0, 0, 0, 0.8) 50%, rgb(0, 0, 0) 100%)",
        }}
      />

      {/* Text Content */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 px-6 text-center max-w-[90vw]"
      >
        <motion.h1
          variants={item}
          className="font-black uppercase text-white leading-[0.85] tracking-tighter
                     drop-shadow-[0_0_60px_rgba(255,255,255,0.2)]"
          style={{ fontSize: "clamp(4rem, 11vw, 14rem)" }}
        >
          ABHI FILMS
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 text-lg md:text-2xl lg:text-3xl text-zinc-400 font-light tracking-wide"
        >
          Capturing Every Moment You Want
        </motion.p>
      </motion.div>

      {/* Parallax Gallery */}
      <div className="relative w-full mt-20 z-10">
        <ParallaxImages />
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none" />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
}
