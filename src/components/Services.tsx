"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Clapperboard, Globe, Radio, UserCheck, Users, MapPin, GraduationCap, X, CheckCircle2, Zap } from "lucide-react";

// Service Definitions with Extended Details
const services = [
    {
        icon: Clapperboard,
        title: "Content Production",
        description: "Videos de alta calidad, reels y material visual diseñado para captar atención.",
        details: {
            deliverables: ["High-End Video Production (4K)", "Viral Shorts & TikToks", "Visual Thread Assets", "Motion Graphics"],
            process: ["Narrative Scripting", "Cinematic Production", "Dynamic Editing", "Deploy & Analytics"],
            impact: "Maximize retention and visual authority across all platforms."
        }
    },
    {
        icon: Users,
        title: "Community Building",
        description: "Gestión y crecimiento de Telegram/Discord. Convertimos usuarios en creyentes.",
        details: {
            deliverables: ["Discord/Telegram Architecture", "24/7 Moderation Teams", "Engagement Bots & Games", "Governance Setup"],
            process: ["Audit & Strategy", "Community Onboarding", "Daily Engagement", "Growth Campaigns"],
            impact: "Create a self-sustaining ecosystem of loyal token holders."
        }
    },
    {
        icon: Radio,
        title: "Live Events & Gaming",
        description: "Game Nights y AMAs gamificados para maximizar la retención y diversión.",
        details: {
            deliverables: ["Hosted AMAs (X Spaces)", "Weekly Game Nights", "Tournament Organization", "Live Stream Production"],
            process: ["Event Planning", "Hype Generation", "Live Housting", "Post-Event Rewards"],
            impact: "Boost active daily users (DAU) and social sentiment."
        }
    },
    {
        icon: Brain,
        title: "KOL Management",
        description: "Gestión de campañas con red de influencers para un alcance masivo amplificado.",
        details: {
            deliverables: ["Curated KOL List", "Campaign Strategy", "Negotiation & Management", "Performance Tracking"],
            process: ["Target Audience Analysis", "KOL Outreach", "Content Review", "ROI Reporting"],
            impact: "Amplify reach through trusted voices in the crypto space."
        }
    },
    {
        icon: UserCheck,
        title: "Brand Ambassador",
        description: "Representación oficial. La cara visible y constante del proyecto.",
        details: {
            deliverables: ["Official Representation", "Consistent Video Presence", "Review & Analysis Videos", "Crisis Management"],
            process: ["Brand Deep Dive", "Message Alignment", "Regular Content Output", "Feedback Loop"],
            impact: "Build long-term trust and face recognition for the protocol."
        }
    },
    {
        icon: GraduationCap,
        title: "User Onboarding",
        description: "Tutoriales educativos para guiar a nuevos usuarios en el uso del protocolo.",
        details: {
            deliverables: ["Step-by-Step Tutorials", "Documentation Video Guides", "Academy Content", "FAQ Video Series"],
            process: ["UX Audit", "Scripting Simplicity", "Screen Recording", "Voiceover & Edit"],
            impact: "Reduce churn and lower the barrier to entry for non-technical users."
        }
    },
    {
        icon: MapPin,
        title: "IRL Representation",
        description: "Presencia física en conferencias y eventos para networking cara a cara.",
        details: {
            deliverables: ["Conference Attendance", "Booth Representation", "Private Networking Dinners", "Live Content Creation"],
            process: ["Event Selection", "Logistics Planning", "On-Ground Networking", "Lead Collection"],
            impact: "Secure high-value partnerships and institutional connections."
        }
    },
    {
        icon: Globe,
        title: "LATAM Expansion",
        description: "Adaptación cultural y traducción para dominar el mercado hispano.",
        details: {
            deliverables: ["Spanish Content Localization", "Regional KOL Partnerships", "LATAM Media PR", "Spanish Community Mods"],
            process: ["Market Analysis", "Cultural Adaptation", "Launch Campaign", "Regional Growth"],
            impact: "Unlock one of the fastest-growing crypto markets in the world."
        }
    }
];

export default function Services() {
    const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

    return (
        <section id="services" className="py-24 px-4 bg-black/40 backdrop-blur-sm border-y border-white/5 scroll-mt-20 relative">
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
                            layoutId={`card-${index}`}
                            key={index}
                            onClick={() => setSelectedService(service)}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 rounded-xl bg-gradient-to-br from-gray-900 to-black border border-white/10 hover:border-neon-blue/50 transition-all duration-300 group hover:shadow-[0_0_25px_rgba(0,243,255,0.1)] relative overflow-hidden cursor-pointer"
                        >
                            <motion.div layoutId={`glow-${index}`} className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="flex items-center gap-4 mb-4 relative z-10">
                                <motion.div layoutId={`icon-${index}`} className="w-10 h-10 rounded-lg bg-neon-blue/10 flex items-center justify-center text-neon-blue group-hover:bg-neon-blue group-hover:text-black transition-colors duration-300">
                                    <service.icon className="w-5 h-5" />
                                </motion.div>
                                <motion.h3 layoutId={`title-${index}`} className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors leading-tight">{service.title}</motion.h3>
                            </div>

                            <motion.p layoutId={`desc-${index}`} className="text-gray-400 text-sm leading-relaxed relative z-10">
                                {service.description}
                            </motion.p>

                            <div className="mt-4 flex items-center justify-end">
                                <span className="text-xs text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                    EXPLORE DATA <Zap className="w-3 h-3" />
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal Overlay */}
            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />

                        <motion.div
                            layoutId={`card-${services.indexOf(selectedService)}`}
                            className="w-full max-w-2xl bg-gray-900 border border-neon-blue/30 rounded-2xl p-8 relative z-10 shadow-[0_0_50px_rgba(0,243,255,0.2)] overflow-hidden"
                        >
                            {/* Background Elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 blur-[80px] pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-40 h-40 bg-neon-purple/10 blur-[60px] pointer-events-none" />

                            <button
                                onClick={(e) => { e.stopPropagation(); setSelectedService(null); }}
                                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors z-20"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="flex flex-col md:flex-row gap-8 relative z-10">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-6">
                                        <motion.div layoutId={`icon-${services.indexOf(selectedService)}`} className="w-16 h-16 rounded-2xl bg-neon-blue text-black flex items-center justify-center">
                                            <selectedService.icon className="w-8 h-8" />
                                        </motion.div>
                                        <motion.h3 layoutId={`title-${services.indexOf(selectedService)}`} className="text-3xl font-bold text-white">{selectedService.title}</motion.h3>
                                    </div>

                                    <motion.p layoutId={`desc-${services.indexOf(selectedService)}`} className="text-gray-300 text-lg mb-8 leading-relaxed">
                                        {selectedService.description}
                                    </motion.p>

                                    <div className="mb-8">
                                        <h4 className="text-sm text-neon-blue font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                                            <Zap className="w-4 h-4" /> Strategic Impact
                                        </h4>
                                        <p className="text-white bg-white/5 p-4 rounded-lg border-l-2 border-neon-blue italic">
                                            "{selectedService.details.impact}"
                                        </p>
                                    </div>
                                </div>

                                <div className="flex-1 space-y-8">
                                    <div>
                                        <h4 className="text-sm text-gray-400 font-bold tracking-widest uppercase mb-4">Core Deliverables</h4>
                                        <ul className="space-y-3">
                                            {selectedService.details.deliverables.map((item, i) => (
                                                <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                                    <CheckCircle2 className="w-5 h-5 text-neon-blue shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="text-sm text-gray-400 font-bold tracking-widest uppercase mb-4">Execution Protocol</h4>
                                        <div className="flex flex-col gap-2">
                                            {selectedService.details.process.map((step, i) => (
                                                <div key={i} className="flex items-center gap-3 text-sm">
                                                    <span className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs font-mono text-neon-blue border border-white/10">{i + 1}</span>
                                                    <span className="text-gray-400">{step}</span>
                                                </div>
                                            ))}
                                        </div>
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
