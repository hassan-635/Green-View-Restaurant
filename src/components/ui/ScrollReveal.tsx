"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
    children: ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    className?: string;
    enableOverflow?: boolean;
}

export default function ScrollReveal({
    children,
    width = "fit-content",
    delay = 0,
    direction = "up",
    className = "",
    enableOverflow = false
}: ScrollRevealProps) {

    const getDirectionOffset = () => {
        switch (direction) {
            case "up": return { y: 50 };
            case "down": return { y: -50 };
            case "left": return { x: 50 };
            case "right": return { x: -50 };
            case "none": return {};
            default: return { y: 50 };
        }
    };

    return (
        <div style={{ width, overflow: enableOverflow ? "visible" : "hidden" }} className={className}>
            <motion.div
                variants={{
                    hidden: { opacity: 0, ...getDirectionOffset() },
                    visible: { opacity: 1, x: 0, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay, ease: "easeOut" }}
            >
                {children}
            </motion.div>
        </div>
    );
}
