"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Cpu, Crosshair, Aperture, Signal } from "lucide-react";

const navItems = [
    { name: "Services", href: "#services", label: "01" },
    { name: "Mission", href: "#roadmap", label: "02" },
    { name: "Work", href: "#gallery", label: "03" },
    { name: "Contact", href: "#contact", label: "04" },
];

export default function FloatingNav() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-6 p-4 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                >
                    <div className="flex flex-col items-center gap-4">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 font-mono text-xs font-bold hover:text-neon-blue hover:bg-white/5 hover:border border-transparent hover:border-neon-blue/30 transition-all relative group"
                                aria-label={item.name}
                            >
                                {item.label}

                                {/* Tooltip Right */}
                                <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-black text-xs px-3 py-1.5 rounded text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10 tracking-widest uppercase">
                                    {item.name}
                                </span>
                            </a>
                        ))}
                    </div>

                    <div className="w-8 h-[1px] bg-white/10" />

                    <a
                        href="/dossier.pdf"
                        download="dossier.pdf"
                        className="p-3 bg-neon-blue/10 border border-neon-blue/50 text-neon-blue rounded-full hover:bg-neon-blue hover:text-black hover:shadow-[0_0_15px_var(--color-neon-blue)] transition-all active:scale-95 group relative"
                        aria-label="Download Dossier"
                    >
                        <Download className="w-5 h-5" />
                        {/* Tooltip Right */}
                        <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-neon-blue text-black font-bold text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none tracking-widest uppercase shadow-[0_0_15px_var(--color-neon-blue)]">
                            DOSSIER
                        </span>
                    </a>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
