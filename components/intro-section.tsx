"use client";

import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";

const cards = [
  {
    id: 1,
    label: "project",
    src: "/film-1.jpg",
    rotate: -6,
  },
  {
    id: 2,
    label: "personal",
    src: "/film-2.jpg",
    rotate: 4,
  },
  {
    id: 3,
    label: "wedding",
    src: "/film-3.jpg",
    rotate: -2,
  },
  { id: 4,
    label: "event", 
    src: "/film-2.jpg", 
    rotate: 7 },
];

export function IntroSection() {
  const ref = useRef(null);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const [activeCard, setActiveCard] = useState(0);
  const [progress, setProgress] = useState(0);

  // Transform scroll progress to active card index
  const cardProgress = useTransform(scrollYProgress, [0, 1], [0, cards.length - 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setProgress(latest);
    
    // Calculate active card with hysteresis for smoother transitions
    const step = 1 / cards.length;
    const index = Math.floor(latest / step);
    const newActiveCard = Math.min(index, cards.length - 1);
    
    // Only update if there's a significant change
    if (newActiveCard !== activeCard) {
      setActiveCard(newActiveCard);
    }
  });

  // Calculate individual card progress for smoother stacking
  const getCardProgress = (index: number) => {
    const cardStart = index / cards.length;
    const cardEnd = (index + 1) / cards.length;
    return Math.max(0, Math.min(1, (progress - cardStart) / (cardEnd - cardStart)));
  };

  return (
    <section
      ref={ref}
      className="h-[400vh] bg-black text-white px-6 md:px-20 py-20 md:py-32 flex flex-col md:flex-row gap-10 relative"
    >
      {/* STICKY CONTAINER */}
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen w-full flex flex-col md:flex-row gap-10 items-center justify-center"
      >
        {/* LEFT CONTENT */}
        <div className="w-full md:w-1/2 h-fit px-4 md:px-0">
          <h2 className="text-4xl md:text-7xl font-bold leading-tight">
            We capture the best.
            <br />
            <span className="text-gray-500">Be it </span>
            <span className="text-lime-400 relative inline-block h-[1.2em] overflow-visible">
              {cards.map((c, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: activeCard === i ? 1 : 0,
                    y: activeCard === i ? 0 : 40,
                  }}
                  transition={{ 
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                    opacity: { duration: 0.6 }
                  }}
                  className="absolute left-0 top-0 whitespace-nowrap"
                >
                  {c.label}
                </motion.span>
              ))}
            </span>
          </h2>

          <p className="text-gray-400 text-lg max-w-md mt-6">
            From intimate weddings to large-scale commercials, we bring a
            cinematic eye to every project.
          </p>
        </div>

        {/* STACKED CARDS */}
        <div className="w-full md:w-1/2 h-[500px] md:h-[600px] flex justify-center items-center">
          <div className="relative w-full max-w-[400px] h-full">
            {cards.map((card, i) => {
              const isActive = i === activeCard;
              const cardProg = getCardProgress(i);
              const distanceFromActive = Math.abs(i - activeCard);
              
              return (
                <motion.div
                  key={card.id}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 
                      i < activeCard ? 0.3 : // Cards that have passed
                      0.7 - distanceFromActive * 0.15, // Upcoming cards
                    scale: isActive ? 1 : 
                      0.95 - distanceFromActive * 0.03,
                    y: isActive ? 0 : 
                      (i < activeCard ? -20 : 20) + distanceFromActive * 40,
                    rotate: isActive ? 0 : card.rotate,
                    zIndex: isActive ? 40 : 30 - i,
                    filter: isActive ? "brightness(1)" : "brightness(0.7)",
                  }}
                  transition={{
                    duration: 1.2,
                    ease: [0.16, 1, 0.3, 1],
                    scale: { duration: 0.8 },
                    rotate: { duration: 0.8 },
                  }}
                  className="absolute top-1/2 left-1/2 w-[90%] h-[90%] -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    animate={{
                      rotate: isActive ? card.rotate : 0,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative w-full h-full rounded-3xl overflow-hidden bg-gray-900 shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/5"
                  >
                    <Image
                      src={card.src}
                      alt={card.label}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 90vw, 400px"
                      priority={i === 0}
                    />
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 ring-2 ring-lime-400/30 rounded-3xl pointer-events-none"
                      />
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}