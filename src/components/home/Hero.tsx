"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import dynamic from "next/dynamic";

// Dynamically import 3D scene to avoid SSR issues
const Scene3D = dynamic(() => import("@/components/3d/LeafScene"), { ssr: false });

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(".hero-text", {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power4.out",
                delay: 0.5,
            })
                .from(".hero-btn", {
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.5,
                    ease: "back.out(1.7)",
                }, "-=0.5");

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen w-full flex items-center overflow-hidden bg-background pt-20"
        >
            {/* 3D Background/Element */}
            <div className="absolute top-0 right-0 w-full h-full md:w-1/2 md:left-1/2 z-0 pointer-events-none opacity-60 md:opacity-100">
                <Scene3D />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 w-full">
                <div ref={textRef} className="space-y-8 text-center md:text-left">
                    <h2 className="hero-text text-xl md:text-2xl font-outfit text-secondary tracking-widest uppercase">
                        Organic & Luxury
                    </h2>
                    <h1 className="hero-text text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-foreground leading-tight">
                        Taste the <br />
                        <span className="text-primary italic">Nature</span>
                    </h1>
                    <p className="hero-text text-lg md:text-xl text-accent/80 font-outfit max-w-lg mx-auto md:mx-0">
                        Immerse yourself in a culinary journey where sustainable sourcing meets premium gastronomy.
                    </p>

                    <div className="hero-btn pt-4 flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                        <Link href="/contact#reservation">
                            <button className="px-8 py-4 bg-primary text-secondary rounded-full font-bold text-lg hover:bg-secondary hover:text-primary transition-all duration-300 shadow-xl">
                                Book a Table
                            </button>
                        </Link>
                        <Link href="/menu">
                            <button className="px-8 py-4 border border-secondary text-secondary rounded-full font-bold text-lg hover:bg-secondary/10 transition-all duration-300">
                                View Menu
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
