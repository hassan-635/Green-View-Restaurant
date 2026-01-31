"use client";

import { Leaf, Award, Utensils } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: <Leaf className="w-12 h-12 text-primary" />,
        title: "100% Organic",
        description: "Sourced directly from local farmers who share our commitment to sustainability.",
    },
    {
        icon: <Utensils className="w-12 h-12 text-primary" />,
        title: "Culinary Excellence",
        description: "Masterpieces crafted by world-renowned chefs using seasonal ingredients.",
    },
    {
        icon: <Award className="w-12 h-12 text-primary" />,
        title: "Award Winning",
        description: "Recognized by Michelin and other prestigious culinary bodies for 3 years running.",
    },
];

export default function Features() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".feature-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 relative overflow-hidden">
            {/* Textured Background */}
            <div className="absolute inset-0 bg-accent/10" />
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay" />
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute top-1/2 -right-24 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

            <div className="relative z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h3 className="text-primary font-outfit uppercase tracking-widest mb-2">Why Choose Us</h3>
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-background">
                            Experience the Green View Difference
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card bg-background p-8 rounded-2xl shadow-lg border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="bg-accent/30 w-20 h-20 rounded-full flex items-center justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h4 className="text-2xl font-playfair font-bold text-primary mb-4">{feature.title}</h4>
                                <p className="font-outfit text-accent/80 text-lg leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
