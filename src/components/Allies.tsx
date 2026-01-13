"use client";

import { motion } from "framer-motion";

// Placeholder Logos - Replace with actual SVGs or Images
const branding = ["NEXUS", "CYBERCORP", "FUTURE_LABS", "OMEGA", "PULSE"]; // EDITAR AQUI

export default function Allies() {
    return (
        <section className="py-20 bg-black/50 backdrop-blur-sm border-y border-white/5">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <p className="text-gray-500 text-sm tracking-widest mb-8 uppercase">Trusted by Industry Leaders</p>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
                    {branding.map((brand, index) => (
                        <motion.div
                            key={index}
                            className="text-2xl md:text-3xl font-black tracking-tighter text-gray-700 cursor-pointer select-none"
                            whileHover={{
                                scale: 1.1,
                                color: "var(--color-neon-blue)",
                                textShadow: "0 0 20px var(--color-neon-blue)"
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            {brand}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
