// "use client";

// import {
//   motion,
//   useScroll,
//   useSpring,
//   useTransform,
//   useMotionValue,
//   useVelocity,
//   useAnimationFrame,
// } from "framer-motion";
// import { wrap } from "@motionone/utils";
// import Image from "next/image";
// import { useRef, useEffect, useState } from "react";

// export function ParallaxImages() {
//   const baseX = useMotionValue(0);

//   const { scrollY } = useScroll();
//   const scrollVelocity = useVelocity(scrollY);

//   const smoothVelocity = useSpring(scrollVelocity, {
//     damping: 50,
//     stiffness: 400,
//   });

//   const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 6], {
//     clamp: false,
//   });

//   const baseVelocity = -100; // Right to left

//   const images = [
//     {
//       src: "https://framerusercontent.com/images/jpaKqexW4JoVIiGTVfYP5Iae9IM.jpg",
//       alt: "Madrid Cover",
//     },
//     {
//       src: "https://framerusercontent.com/images/RUlOOlNfkPyb8RBTpeAoIeNzJmY.jpg",
//       alt: "Elegant Cover",
//     },
//     {
//       src: "https://framerusercontent.com/images/oY1fwcqcfQUIXV83aiFoLRZ71tw.jpg",
//       alt: "Aquatic Cover",
//     },
//     {
//       src: "https://framerusercontent.com/images/8nwPznw1QNIt9NpuYZuffGDhKs.jpg",
//       alt: "Innovate Cover",
//     },
//     {
//       src: "https://framerusercontent.com/images/XSBNE1PVsyDCMfVhe4Q8tG7k.jpg",
//       alt: "Boxed Cover",
//     },
//   ];

//   const containerRef = useRef<HTMLDivElement>(null);
//   const [totalWidth, setTotalWidth] = useState(0);

//   // Calculate the total width of the cards dynamically
//   useEffect(() => {
//     if (containerRef.current) {
//       const width = containerRef.current.scrollWidth;
//       setTotalWidth(width);
//     }
//   }, [images]);

//   const x = useTransform(baseX, (v) => `${wrap(-totalWidth, 0, v)}px`);

//   useAnimationFrame((t, delta) => {
//     const moveBy = baseVelocity * (delta / 1000);
//     const boosted = moveBy + moveBy * Math.abs(velocityFactor.get());
//     baseX.set(baseX.get() + boosted);
//   });

//   return (
//     <div
//       className="w-full overflow-hidden py-10"
//       style={{ perspective: "1200px" }}
//     >
//       <motion.div
//         ref={containerRef}
//         className="flex gap-[0.6vw]"
//         style={{
//           x,
//           transformStyle: "preserve-3d",
//           rotateY: 40,
//         }}
//       >
//         {images.map((item, i) => (
//           <motion.div
//             key={i}
//             className="relative h-[60vh] w-[38vw] shrink-0 rounded-[20px] overflow-hidden"
//             whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
//             transition={{ duration: 0.3 }}
//           >
//             <Image
//               src={item.src}
//               alt={item.alt}
//               fill
//               className="object-cover"
//               sizes="32vw"
//             />
//           </motion.div>
//         ))}
//       </motion.div>
//     </div>
//   );
// }
"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";
import { wrap } from "@motionone/utils";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

export function ParallaxImages() {
  const baseX = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 6], {
    clamp: false,
  });

  const baseVelocity = -100; // right → left

  const images = [
    {
      src: "https://framerusercontent.com/images/jpaKqexW4JoVIiGTVfYP5Iae9IM.jpg",
      alt: "Madrid Cover",
    },
    {
      src: "https://framerusercontent.com/images/RUlOOlNfkPyb8RBTpeAoIeNzJmY.jpg",
      alt: "Elegant Cover",
    },
    {
      src: "https://framerusercontent.com/images/oY1fwcqcfQUIXV83aiFoLRZ71tw.jpg",
      alt: "Aquatic Cover",
    },
    {
      src: "https://framerusercontent.com/images/8nwPznw1QNIt9NpuYZuffGDhKs.jpg",
      alt: "Innovate Cover",
    },
    {
      src: "https://framerusercontent.com/images/XSBNE1PVsyDCMfVhe4Q8tG7k.jpg",
      alt: "Boxed Cover",
    },
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const [totalWidth, setTotalWidth] = useState(0);

  // Measure the width of one set of images for proper wrap
  useEffect(() => {
    function updateWidth() {
      if (firstSetRef.current) {
        const width = firstSetRef.current.scrollWidth;
        setTotalWidth(width);
      }
    }
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [images]);

  // Smooth infinite loop using wrap
  const x = useTransform(baseX, (v) => `${wrap(-totalWidth, 0, v)}px`);

  useAnimationFrame((t, delta) => {
    const moveBy = baseVelocity * (delta / 1000);
    const boosted = moveBy + moveBy * Math.abs(velocityFactor.get());
    baseX.set(baseX.get() + boosted);
  });

  return (
    <div
      className="w-full overflow-hidden py-10"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        ref={containerRef}
        className="flex gap-[1rem]"
        style={{
          x,
          transformStyle: "preserve-3d",
        }}
      >
        {/* First set */}
        <div ref={firstSetRef} className="flex gap-[1rem]">
          {images.map((item, i) => (
            <motion.div
              key={i}
              className="relative shrink-0 rounded-[20px] overflow-hidden w-[38vw] h-[60vh]"
              whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Second set for seamless loop */}
        <div className="flex gap-[1rem]">
          {images.map((item, i) => (
            <motion.div
              key={`loop-${i}`}
              className="relative shrink-0 rounded-[20px] overflow-hidden w-[38vw] h-[60vh]"
              whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
