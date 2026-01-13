"use client";

import { motion } from "framer-motion";

// Real Partners
const branding = ["BASE", "IMMUTABLE", "STELLAR", "AVALANCHE", "ARBITRUM", "RONIN"];

// Duplicate array for seamless loop
const marqueeList = [...branding, ...branding, ...branding, ...branding];

export default function Allies() {
    return (
        <section className="py-20 bg-black/50 backdrop-blur-sm border-y border-white/5 overflow-hidden relative">
            <div className="max-w-6xl mx-auto px-4 text-center mb-16">
                <span className="text-neon-blue/70 text-xs font-mono tracking-[0.3em] uppercase border-b border-neon-blue/20 pb-4">
                    Trusted by Industry Leaders
                </span>
            </div>

            {/* Fading Edges */}
            <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none" />

            <div className="flex">
                <motion.div
                    className="flex gap-16 md:gap-32 px-16"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    {marqueeList.map((brand, index) => (
                        <div
                            key={index}
                            className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-gray-300 to-gray-600 hover:from-white hover:to-gray-200 transition-all duration-300 cursor-default select-none opacity-50 hover:opacity-100"
                            style={{ filter: "drop-shadow(0 0 0 transparent)" }} // Reset filters
                        >
                            {brand}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
