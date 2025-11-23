// "use client";

// import { motion, useScroll, useMotionValueEvent } from "framer-motion";
// import { useState, useRef } from "react";
// import Image from "next/image";

// const cards = [
//   {
//     id: 1,
//     label: "Product",
//     src: "/film-1.jpg",
//     rotate: -8,
//   },
//   {
//     id: 2,
//     label: "Wedding",
//     src: "/film-2.jpg",
//     rotate: 5,
//   },
//   {
//     id: 3,
//     label: "Personal",
//     src: "/film-3.jpg",
//     rotate: -3,
//   },
//   {
//     id: 4,
//     label: "Anything",
//     src: "/film-4.jpg",
//     rotate: 8,
//   },
// ];

// export function IntroSection() {
//   const ref = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start end", "end start"],
//   });

//   const [activeCard, setActiveCard] = useState(0);

//   useMotionValueEvent(scrollYProgress, "change", (latest) => {
//     const step = 1 / cards.length;
//     const index = Math.floor(latest / step);
//     setActiveCard(Math.min(index, cards.length - 1));
//   });

//   return (
//     <section
//       ref={ref}
//       className="min-h-[200vh] bg-black text-white px-10 md:px-20 py-32 flex flex-col md:flex-row gap-10 relative"
//     >
//       {/* LEFT SIDE TEXT */}
//       <div className="w-full md:w-1/2 sticky md:top-40 h-fit">
//         <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-tight">
//           We capture the best.
//           <br />
//           <span className="text-gray-500">Be it </span>
//           <span className="text-lime-400 relative inline-block h-12">
//             {cards.map((c, i) => (
//               <motion.span
//                 key={i}
//                 animate={{
//                   opacity: activeCard === i ? 1 : 0,
//                   y: activeCard === i ? 0 : 15,
//                 }}
//                 transition={{ duration: 0.35 }}
//                 className="absolute left-0 top-0"
//               >
//                 {c.label}
//               </motion.span>
//             ))}
//           </span>
//         </h2>

//         <p className="text-gray-400 text-lg max-w-md">
//           From intimate weddings to large-scale commercials, we bring a
//           cinematic eye to every project.
//         </p>
//       </div>

//       {/* RIGHT SIDE CARDS */}
//       <div className="w-full md:w-1/2 h-[500px] md:h-[600px] relative">
//         {cards.map((card, i) => {
//           const isActive = activeCard === i;

//           return (
//             <motion.div
//               key={card.id}
//               animate={{
//                 y: isActive ? 0 : 200,
//                 opacity: isActive ? 1 : 0.15,
//                 scale: isActive ? 1 : 0.85,
//                 rotate: isActive ? card.rotate : card.rotate + 10,
//               }}
//               transition={{ duration: 0.6, ease: "easeOut" }}
//               className="absolute w-64 h-80 md:w-80 md:h-[28rem] rounded-2xl overflow-hidden border-4 border-white/10 shadow-xl"
//               style={{ x: i * 20 - 40, zIndex: 100 - i }}
//             >
//               <Image
//                 src={card.src}
//                 fill
//                 alt={card.label}
//                 className="object-cover"
//               />
//             </motion.div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }
"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";

const cards = [
  {
    id: 1,
    label: "project",
    src: "/professional-product-photography.jpg",
    rotate: -6,
  },
  {
    id: 2,
    label: "personal",
    src: "/personal-portrait-photography.jpg",
    rotate: 4,
  },
  {
    id: 3,
    label: "wedding",
    src: "/wedding-ceremony-photography.jpg",
    rotate: -2,
  },
  { id: 4, label: "event", src: "/creative-photography-art.jpg", rotate: 7 },
];

export function IntroSection() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const [activeCard, setActiveCard] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const step = 1 / cards.length;
    const index = Math.floor(latest / step);
    setActiveCard(Math.min(index, cards.length - 1));
  });

  return (
    <section
      ref={ref}
      className="min-h-[200vh] bg-black text-white px-10 md:px-20 py-32 flex flex-col md:flex-row gap-10"
    >
      {/* LEFT CONTENT */}
      <div className="w-full md:w-1/2 sticky md:top-40 h-fit">
        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          We capture the best.
          <br />
          <span className="text-gray-500">Be it </span>
          <span className="text-lime-400 relative inline-block h-20">
            {cards.map((c, i) => (
              <motion.span
                key={i}
                animate={{
                  opacity: activeCard === i ? 1 : 0,
                  y: activeCard === i ? 0 : 20,
                }}
                transition={{ duration: 0.4 }}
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
      <div className="w-full md:w-1/2 h-[650px] sticky md:top-20 flex justify-center items-center">
        <div className="relative w-[430px] h-[600px]">
          {cards.map((card, i) => {
            const isActive = i === activeCard;

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 200, scale: 0.9 }}
                animate={{
                  opacity: isActive ? 1 : 0.4 - i * 0.05,
                  scale: isActive ? 1 : 0.92 - i * 0.03,
                  y: isActive ? 0 : (i - activeCard) * 80,
                  rotate: card.rotate,
                  zIndex: isActive ? 999 : 100 - i,
                }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute w-full h-full"
              >
                <div className="relative w-full h-full rounded-3xl overflow-hidden bg-gray-900 shadow-[0_20px_60px_rgba(0,0,0,0.55)] border border-white/10">
                  <Image
                    src={card.src}
                    alt={card.label}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
