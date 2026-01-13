"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const metrics = [
    { label: "Total Followers", value: 500000, suffix: "+" }, // EDITAR AQUI
    { label: "Monthly Views", value: 2500000, suffix: "" }, // EDITAR AQUI
    { label: "Engagement Rate", value: 12, suffix: "%" }, // EDITAR AQUI
    { label: "Brand Partners", value: 45, suffix: "+" }, // EDITAR AQUI
];

function Counter({ value }: { value: number }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    // Add state to store the display value to prevent hydration mismatch
    const [displayValue, setDisplayValue] = useState(0);

    const springValue = useSpring(0, {
        mass: 1,
        stiffness: 50, // Looser spring for slower count
        damping: 20,
        duration: 2000
    });

    // Transform to rounded number
    const rounded = useTransform(springValue, (latest) => Math.round(latest));

    useEffect(() => {
        if (inView) {
            springValue.set(value);
        }
    }, [inView, value, springValue]);

    // Update logic for display
    useEffect(() => {
        return rounded.on("change", (latest) => {
            setDisplayValue(latest);
        });
    }, [rounded]);

    return <span ref={ref}>{displayValue > 0 ? displayValue.toLocaleString() : 0}</span>;
}

export default function MetricsGrid() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-mono text-center mb-12 text-gray-500">// DATABANK</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, borderColor: "var(--color-neon-blue)" }}
                            className="relative p-8 border border-white/10 bg-black/60 rounded-xl overflow-hidden group"
                        >
                            {/* Corner Accents */}
                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neon-blue opacity-50 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neon-blue opacity-50 group-hover:opacity-100 transition-opacity" />

                            <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2">{metric.label}</h3>
                            <div className="text-4xl md:text-5xl font-bold text-white group-hover:text-neon-blue transition-colors group-hover:drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
                                <Counter value={metric.value} />
                                <span className="text-2xl">{metric.suffix}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
