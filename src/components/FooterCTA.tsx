"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";

export default function FooterCTA() {
    return (
        <footer id="contact" className="relative py-32 px-4 flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Background Radiance */}
            <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-neon-blue/20 blur-[120px] pointer-events-none" />

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-8 relative z-10"
            >
                READY TO <span className="text-neon-blue">DEPLOY?</span>
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-400 max-w-xl mb-12 text-lg relative z-10"
            >
                Let's connect your brand to the network. Elevate your presence with next-gen content strategies.
            </motion.p>

            <div className="flex flex-col md:flex-row gap-6 mt-8 relative z-10 w-full max-w-2xl justify-center px-4">
                <motion.a
                    href="mailto:cabscryptocontacto@gmail.com"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px var(--color-neon-blue)" }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-8 py-5 bg-neon-blue text-black font-bold text-xl rounded-full flex items-center justify-center gap-3 transition-shadow duration-300 shadow-[0_0_20px_rgba(0,243,255,0.6)]"
                >
                    <Mail className="w-6 h-6" />
                    EMAIL LINK
                </motion.a>

                <motion.a
                    href="https://t.me/CaBsCrypto"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px #229ED9" }} // Telegram Blue
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-8 py-5 bg-[#229ED9] text-white font-bold text-xl rounded-full flex items-center justify-center gap-3 transition-shadow duration-300 shadow-[0_0_20px_rgba(34,158,217,0.6)]"
                >
                    <Send className="w-6 h-6" />
                    TELEGRAM UPLINK
                </motion.a>
            </div>

            <div className="mt-20 text-gray-600 text-sm relative z-10 flex gap-8">
                <a href="#" className="hover:text-neon-blue transition-colors">X (TWITTER)</a>
                <a href="#" className="hover:text-neon-blue transition-colors">YOUTUBE</a>
                <a href="#" className="hover:text-neon-blue transition-colors">LINKEDIN</a>
            </div>

            <div className="mt-8 text-gray-800 text-xs relative z-10">
                © 2026 UmBrA. ALL RIGHTS RESERVED.
            </div>
        </footer>
    );
}
