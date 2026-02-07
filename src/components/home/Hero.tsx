"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import dynamic from "next/dynamic";
import FloatingDishNoSSR from "../3d/FloatingDishNoSSR";

// Dynamically import 3D scene to avoid SSR issues
const Scene3D = dynamic(() => import("@/components/3d/LeafScene"), { ssr: false });
const FloatingDish = dynamic(() => import("@/components/3d/FloatingDish"), { ssr: false });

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

            {/* Decorative Overlay for clearer text & density */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
            </div>

            {/* Left Side Decorative Elements (Socials & Badge) */}
            <div className="hidden lg:flex flex-col gap-8 absolute left-8 bottom-0 z-20 items-center">
                <div className="flex flex-col gap-6 text-primary/60">
                    <a href="#" className="hover:text-secondary hover:-translate-y-1 transition-all duration-300 transform -rotate-90 text-sm font-outfit tracking-widest uppercase origin-center w-4 h-20 flex items-center justify-center">Facebook</a>
                    <a href="#" className="hover:text-secondary hover:-translate-y-1 transition-all duration-300 transform -rotate-90 text-sm font-outfit tracking-widest uppercase origin-center w-4 h-20 flex items-center justify-center">Instagram</a>
                </div>
                <div className="w-[1px] h-24 bg-gradient-to-b from-primary/0 via-primary/30 to-primary/0" />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 w-full">
                <div ref={textRef} className="space-y-8 text-center md:text-left relative">
                    {/* Floating Badge on the left of text */}
                    <div className="hidden xl:flex absolute -left-32 top-0 w-24 h-24 bg-white/5 backdrop-blur-md rounded-full border border-white/10 items-center justify-center rotate-12 animate-pulse">
                        <div className="text-center">
                            <span className="block text-2xl font-bold text-secondary">3+</span>
                            <span className="text-[10px] uppercase tracking-wider text-primary">Years <br /> Michelin</span>
                        </div>
                    </div>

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

                        <Link href="/menu">
                            <button className="px-8 py-4 border border-secondary text-secondary rounded-full font-bold text-lg hover:bg-secondary/10 transition-all duration-300">
                                View Menu
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Right Side Visuals */}
                <div className="relative h-full min-h-[400px] flex items-center justify-center hidden md:flex">
                    <div className="relative w-[400px] h-[400px] lg:w-[500px] lg:h-[500px]">


                        {/* Circle Frame */}
                        <div className="absolute inset-4 border border-primary/20 rounded-full scale-80 animate-[spin_60s_linear_infinite] z-0" />
                        <div className="absolute inset-0 border border-secondary/10 rounded-full scale-90 z-0" />

                        {/* Additional Animated Borders for requests */}
                        <div className="absolute -inset-4 border border-secondary/30 rounded-full scale-90 animate-[spin_25s_linear_infinite]" />
                        <div className="absolute -inset-8 border border-dashed border-secondary/20 scale-95 rounded-full animate-[spin_35s_linear_infinite_reverse]" />

                        {/* Actual Image Container */}
                        {/* Actual Image Container - Replaced with 3D Dish */}
                        <div className="absolute inset-0 z-20 flex items-center justify-center">
                            <FloatingDishNoSSR scale={0.9} />
                        </div>

                        {/* Floating Cards */}
                        <div className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-secondary font-bold">100%</div>
                                <div>
                                    <p className="text-secondary font-playfair font-bold">Organic</p>
                                    <p className="text-xs text-white/70">Certified Source</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
