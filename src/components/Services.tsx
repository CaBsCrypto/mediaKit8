"use client";

import { motion } from "framer-motion";
import { Brain, Clapperboard, Globe, Radio, UserCheck, Users, MapPin, GraduationCap } from "lucide-react";

// Service Definitions
const services = [
    {
        icon: Clapperboard,
        title: "Content Production",
        description: "Videos de alta calidad, reels y material visual diseñado para captar atención."
    },
    {
        icon: Users,
        title: "Community Building",
        description: "Gestión y crecimiento de Telegram/Discord. Convertimos usuarios en creyentes."
    },
    {
        icon: Radio,
        title: "Live Events & Gaming",
        description: "Game Nights y AMAs gamificados para maximizar la retención y diversión."
    },
    {
        icon: Brain,
        title: "KOL Management",
        description: "Gestión de campañas con red de influencers para un alcance masivo amplificado."
    },
    {
        icon: UserCheck,
        title: "Brand Ambassador",
        description: "Representación oficial. La cara visible y constante del proyecto."
    },
    {
        icon: GraduationCap,
        title: "User Onboarding",
        description: "Tutoriales educativos para guiar a nuevos usuarios en el uso del protocolo."
    },
    {
        icon: MapPin,
        title: "IRL Representation",
        description: "Presencia física en conferencias y eventos para networking cara a cara."
    },
    {
        icon: Globe,
        title: "LATAM Expansion",
        description: "Adaptación cultural y traducción para dominar el mercado hispano."
    }
];

export default function Services() {
    return (
        <section className="py-24 px-4 bg-black/40 backdrop-blur-sm border-y border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center text-white"
                >
                    OPERATIONAL <span className="text-neon-blue">CAPABILITIES</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-white/10 hover:border-neon-blue/50 transition-all duration-300 group hover:shadow-[0_0_25px_rgba(0,243,255,0.1)] relative overflow-hidden"
                        >
                            {/* Hover Light Effect */}
                            <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="flex items-center gap-4 mb-4 relative z-10">
                                <div className="w-10 h-10 rounded-lg bg-neon-blue/10 flex items-center justify-center text-neon-blue group-hover:bg-neon-blue group-hover:text-black transition-colors duration-300">
                                    <service.icon className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors leading-tight">{service.title}</h3>
                            </div>

                            <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
