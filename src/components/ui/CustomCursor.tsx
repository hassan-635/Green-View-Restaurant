"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        if (!cursor || !follower) return;

        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: "power2.out"
            });
        };

        const handleHoverStart = () => setIsHovering(true);
        const handleHoverEnd = () => setIsHovering(false);

        window.addEventListener("mousemove", moveCursor);

        // Add event listeners to interactive elements
        const interactiveElements = document.querySelectorAll("a, button, input, select, textarea, .cursor-hover");
        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", handleHoverStart);
            el.addEventListener("mouseleave", handleHoverEnd);
        });

        // Cleanup and re-bind on route change if needed (less distinct with Next.js link prefetching, but good for new content)
        // Check MutationObserver for dynamic content if this is buggy.
        const observer = new MutationObserver((mutations) => {
            const interactiveElements = document.querySelectorAll("a, button, input, select, textarea, .cursor-hover");
            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", handleHoverStart);
                el.removeEventListener("mouseleave", handleHoverEnd);
                el.addEventListener("mouseenter", handleHoverStart);
                el.addEventListener("mouseleave", handleHoverEnd);
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            observer.disconnect();
            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", handleHoverStart);
                el.removeEventListener("mouseleave", handleHoverEnd);
            });
        };
    }, [pathname]);

    useEffect(() => {
        const follower = followerRef.current;
        if (!follower) return;

        if (isHovering) {
            gsap.to(follower, {
                scale: 3,
                backgroundColor: "rgba(212, 163, 115, 0.3)", // secondary color transparent
                mixBlendMode: "difference",
                duration: 0.3
            });
        } else {
            gsap.to(follower, {
                scale: 1,
                backgroundColor: "transparent",
                mixBlendMode: "normal",
                duration: 0.3
            });
        }
    }, [isHovering]);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-3 h-3 bg-secondary rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:block" // Hidden on mobile
            />
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-8 h-8 border border-secondary rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-transform hidden md:block"
            />
        </>
    );
}
