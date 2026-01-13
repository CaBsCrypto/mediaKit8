"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isMobile, setIsMobile] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        // Check if mobile to disable cursor
        const checkMobile = () => {
            setIsMobile(window.matchMedia("(pointer: coarse)").matches);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
        };

        window.addEventListener("mousemove", moveCursor);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("resize", checkMobile);
        };
    }, [cursorX, cursorY]);

    if (isMobile) return null;

    return (
        <>
            {/* Main bright cursor */}
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 rounded-full bg-neon-blue mix-blend-screen pointer-events-none z-[9999]"
                style={{
                    translateX: cursorXSpring,
                    translateY: cursorYSpring,
                    boxShadow: "0 0 20px 2px var(--color-neon-blue)",
                }}
            />
            {/* Trailing larger glow */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border border-neon-blue opacity-50 pointer-events-none z-[9998]"
                style={{
                    translateX: cursorXSpring,
                    translateY: cursorYSpring,
                    transition: "transform 0.15s ease-out" // Slightly delayed/different spring could be better but CSS transition adds drag
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
            />
        </>
    );
}
