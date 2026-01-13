"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 z-10">

            {/* Glitch/Neon Title */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 relative group"
            >
                <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                    ACCELERATING
                    <br />
                    <span className="text-neon-blue drop-shadow-[0_0_15px_rgba(0,243,255,0.8)]">
                        WEB3 ADOPTION
                    </span>
                </span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12"
            >
                Strategic Content, Community Activation, and Global Expansion for Next-Gen Protocols.
            </motion.p>

            {/* Interactive Power Button CTA */}
            <motion.a
                href="#services"
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px var(--color-neon-blue)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-transparent border-2 border-neon-blue text-neon-blue font-bold rounded-none uppercase tracking-widest overflow-hidden transition-all duration-300 hover:bg-neon-blue hover:text-black cursor-pointer inline-flex items-center gap-2"
            >
                <span className="relative z-10 flex items-center gap-2">
                    INITIATE PROTOCOL <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-neon-blue opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
            </motion.a>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 flex flex-col items-center gap-2 text-neon-blue/50 text-xs tracking-widest"
            >
                <span>SCROLL TO INITIATE</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-[1px] h-8 bg-neon-blue"
                />
            </motion.div>
        </section>
    );
}
