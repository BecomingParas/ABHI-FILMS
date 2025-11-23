"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        // Pointer events auto allows clicking links while the header wrapper ignores clicks (for layout)
        className={`
          pointer-events-auto
          flex items-center gap-6 px-6 py-3 
          transition-all duration-300 ease-in-out
          backdrop-blur-[10px]
          border border-solid
        `}
        style={{
          // Exact values from your Framer snippet:
          backgroundColor: "rgba(0, 0, 0, 0.25)",
          borderColor: "rgb(64, 64, 64)",
          borderRadius: "24px",
        }}
      >
        {/* Logo Area */}
        <Link
          href="/"
          className="flex items-center gap-2 opacity-100 hover:opacity-80 transition-opacity"
        >
          {/* Replicating the Logo feel */}
          <div className="w-6 h-6 bg-lime-400 rounded-[4px] flex items-center justify-center text-black font-bold text-xs italic transform -skew-x-12">
            A
          </div>
          <span className="sr-only">Focus Studios</span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/projects"
            className="text-sm font-medium text-white hover:text-lime-400 transition-colors"
          >
            Projects
          </Link>
          {["About", "Contact"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-sm font-medium text-white hover:text-lime-400 transition-colors"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white h-8 w-8 hover:bg-white/10 rounded-full"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-[#0a0a0a] border-l-[#333] text-white"
            >
              <nav className="flex flex-col gap-6 mt-10">
                <Link
                  href="/projects"
                  className="text-2xl font-bold hover:text-lime-400 transition-colors"
                >
                  Projects
                </Link>
                {["About", "Contact"].map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase()}`}
                    className="text-2xl font-bold hover:text-lime-400 transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
