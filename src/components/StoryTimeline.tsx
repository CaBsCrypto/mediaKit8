"use client";

import { motion } from "framer-motion";

const events = [
    {
        year: "PHASE 01",
        title: "Project Analysis",
        description: "Estudio profundo del proyecto. Analizamos la visión, tecnología y potencial para alinear la estrategia de comunicación."
    },
    {
        year: "PHASE 02",
        title: "Content Synthesis",
        description: "Creación de contenido de alto impacto. Diseñamos narrativas visuales y piezas clave para captar la atención."
    },
    {
        year: "PHASE 03",
        title: "Community Uplink",
        description: "Activación de la comunidad. Invitamos a usuarios a conocer, probar y adoptar la tecnología del proyecto."
    },
    {
        year: "PHASE 04",
        title: "Engagement Protocol",
        description: "Noches de juegos y recompensas. Un espacio interactivo donde entregamos premios mientras educamos sobre el proyecto en vivo."
    },
];

export default function StoryTimeline() {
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
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="mb-12 relative pl-8 md:pl-0"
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
                                <div className="border border-white/10 bg-black/40 backdrop-blur-md p-6 rounded-lg hover:border-neon-blue/50 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)] transition-all duration-300 group">
                                    <span className="text-neon-blue font-mono text-sm tracking-widest">{event.year}</span>
                                    <h3 className="text-xl font-bold text-white mt-1 mb-2 group-hover:text-neon-blue transition-colors">{event.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {event.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
