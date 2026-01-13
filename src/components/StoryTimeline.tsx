"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Target, FileText, Zap } from "lucide-react";

// Timeline Data with Extended Details
const events = [
    {
        year: "PHASE 01",
        title: "Project Analysis",
        description: "Estudio profundo del proyecto. Analizamos la visión, tecnología y potencial para alinear la estrategia de comunicación.",
        details: {
            tactics: ["Market Audit & Positioning", "Competitor Reconnaissance", "Narrative Workshop", "Target Audience Profiling"],
            output: "Strategic Blueprint Document",
            icon: Target
        }
    },
    {
        year: "PHASE 02",
        title: "Content Synthesis",
        description: "Creación de contenido de alto impacto. Diseñamos narrativas visuales y piezas clave para captar la atención.",
        details: {
            tactics: ["Video Production (Long/Short)", "Visual Identity System", "Thread Design & Copywriting", "Meme Engineering"],
            output: "High-Fidelity Media Assets",
            icon: FileText
        }
    },
    {
        year: "PHASE 03",
        title: "Community Uplink",
        description: "Activación de la comunidad. Invitamos a usuarios a conocer, probar y adoptar la tecnología del proyecto.",
        details: {
            tactics: ["Discord Structure Optimization", "Mod Team Training", "Daily Hype Cycles", "Incentive Alignment"],
            output: "Self-Sustaining Community Core",
            icon: Zap
        }
    },
    {
        year: "PHASE 04",
        title: "Engagement Protocol",
        description: "Noches de juegos y recompensas. Un espacio interactivo donde entregamos premios mientras educamos sobre el proyecto en vivo.",
        details: {
            tactics: ["Hosted Game Nights", "Live AMA Hosting", "Token Gated Events", "Leaderboard Systems"],
            output: "Maximum Retention & DAU Growth",
            icon: Zap
        }
    },
];

export default function StoryTimeline() {
    const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);

    return (
        <section className="relative py-20 px-4 max-w-4xl mx-auto">
            <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-white drop-shadow-[0_0_10px_var(--color-neon-blue)]"
            >
                MISSION PROTOCOL
            </motion.h2>

            <div className="relative border-l-2 border-white/10 ml-4 md:ml-1/2 md:-translate-x-[1px]">
                {events.map((event, index) => (
                    <motion.div
                        layoutId={`timeline-card-${index}`}
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="mb-12 relative pl-8 md:pl-0 cursor-pointer group"
                        onClick={() => setSelectedEvent(event)}
                    >
                        {/* Node */}
                        <motion.div
                            initial={{ scale: 0, backgroundColor: "#000" }}
                            whileInView={{ scale: 1, backgroundColor: "var(--color-neon-blue)" }}
                            transition={{ duration: 0.3, delay: index * 0.2 + 0.2 }}
                            className="absolute left-[-5px] top-1 w-3 h-3 rounded-full border border-neon-blue shadow-[0_0_10px_var(--color-neon-blue)] z-10 md:left-1/2 md:-translate-x-[5.5px]"
                        />

                        <div className={`md:flex ${index % 2 === 0 ? "md:flex-row-reverse" : ""} gap-12 items-start`}>
                            {/* Spacer for desktop alignment */}
                            <div className="hidden md:block flex-1" />

                            <div className="flex-1">
                                <motion.div
                                    className="border border-white/10 bg-black/40 backdrop-blur-md p-6 rounded-lg hover:border-neon-blue/50 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)] transition-all duration-300"
                                >
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <span className="text-neon-blue font-mono text-sm tracking-widest block mb-1">{event.year}</span>
                                            <motion.h3 layoutId={`timeline-title-${index}`} className="text-xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">{event.title}</motion.h3>
                                        </div>
                                        <span className="text-xs text-gray-500 group-hover:text-neon-blue transition-colors border border-white/10 px-2 py-1 rounded">
                                            EXPAND +
                                        </span>
                                    </div>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {event.description}
                                    </p>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal Overlay */}
            <AnimatePresence>
                {selectedEvent && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedEvent(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />

                        <motion.div
                            layoutId={`timeline-card-${events.indexOf(selectedEvent)}`}
                            className="w-full max-w-xl bg-gray-900 border border-neon-blue/30 rounded-2xl p-8 relative z-10 shadow-[0_0_50px_rgba(0,243,255,0.2)] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Background Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 blur-[80px] pointer-events-none" />

                            <button
                                onClick={() => setSelectedEvent(null)}
                                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors z-20"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="mb-8">
                                <span className="text-neon-blue font-mono text-sm tracking-widest block mb-2">{selectedEvent.year}</span>
                                <motion.h3 layoutId={`timeline-title-${events.indexOf(selectedEvent)}`} className="text-3xl font-bold text-white mb-4">{selectedEvent.title}</motion.h3>
                                <p className="text-gray-300 leading-relaxed">
                                    {selectedEvent.description}
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-sm text-gray-400 font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                                        <selectedEvent.details.icon className="w-4 h-4 text-neon-blue" /> Tactical Operations
                                    </h4>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {selectedEvent.details.tactics.map((tactic, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-gray-300 bg-white/5 p-2 rounded border border-white/5">
                                                <div className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
                                                {tactic}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="text-sm text-gray-400 font-bold tracking-widest uppercase mb-2">Primary Output</h4>
                                    <div className="p-4 rounded-lg bg-neon-blue/10 border border-neon-blue/30 flex items-center justify-between">
                                        <span className="text-white font-bold">{selectedEvent.details.output}</span>
                                        <Zap className="w-5 h-5 text-neon-blue" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
