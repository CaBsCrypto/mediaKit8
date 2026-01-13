"use client";

import { motion } from "framer-motion";

export default function BackgroundGraphics() {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />

            {/* Glowing Orb 1 */}
            <motion.div
                className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-neon-blue/20 blur-[100px]"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Glowing Orb 2 */}
            <motion.div
                className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-neon-purple/20 blur-[120px]"
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                }}
            />

            {/* Abstract Geometric Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20">
                <motion.path
                    d="M0,100 Q400,300 800,100 T1600,100"
                    fill="none"
                    stroke="var(--color-neon-blue)"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                />
                <motion.circle
                    cx="80%" cy="20%" r="50"
                    stroke="var(--color-neon-blue)"
                    strokeWidth="1"
                    fill="transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
            </svg>
        </div>
    );
}
