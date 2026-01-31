"use client";

import { Quote } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

// Simple testimonials grid instead of complex carousel for robustness
const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "Food Critic",
        quote: "A culinary masterpiece. The best organic dining experience in the city, hands down.",
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Local Guide",
        quote: "The atmosphere is simply magical. Floating leaves, soft lights, and incredible food.",
    },
    {
        id: 3,
        name: "Emma Wilson",
        role: "Verified Guest",
        quote: "Perfect for special occasions. The service was impeccable and the risotto was divine.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-primary text-accent relative overflow-hidden">
            {/* Background decorative elements could go here */}
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <ScrollReveal width="100%">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-secondary mb-4">
                            Guest Experiences
                        </h2>
                        <div className="w-24 h-1 bg-secondary mx-auto rounded-full" />
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <ScrollReveal key={t.id} delay={idx * 0.1} width="100%">
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors duration-300 h-full">
                                <Quote className="text-secondary w-10 h-10 mb-6 opacity-80" />
                                <p className="font-outfit text-lg md:text-xl italic mb-8 leading-relaxed">
                                    "{t.quote}"
                                </p>
                                <div>
                                    <h4 className="font-playfair font-bold text-secondary text-xl">{t.name}</h4>
                                    <span className="font-outfit text-sm opacity-60 uppercase tracking-widest">{t.role}</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
