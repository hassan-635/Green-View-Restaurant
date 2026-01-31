import React from 'react';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
    title: 'About Us | Green View Restaurant',
    description: 'Our story of sustainability, passion, and culinary excellence.',
};

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-32 pb-16 px-6 bg-background text-foreground">
            <div className="max-w-6xl mx-auto">
                {/* Section 1: Story */}
                <section className="grid md:grid-cols-2 gap-12 items-center mb-24">
                    <ScrollReveal direction="right" className="space-y-6">
                        <h1 className="text-5xl md:text-6xl font-playfair font-bold text-primary">Our Story</h1>
                        <p className="text-lg font-outfit leading-relaxed opacity-90">
                            Founded in 2024, Green View started with a simple mission: to bridge the gap between fine dining and environmental stewardship.
                            Nestled in the heart of the city yet designed as a sanctuary, we bring the tranquility of nature to your table.
                        </p>
                        <p className="text-lg font-outfit leading-relaxed opacity-90">
                            Every ingredient tells a story of local farmers, sustainable practices, and seasonality. We believe that true luxury lies in purity and distinctive flavors.
                        </p>
                    </ScrollReveal>
                    <ScrollReveal direction="left" delay={0.2} width="100%">
                        <div className="relative h-[500px] w-full bg-primary/10 rounded-2xl overflow-hidden shadow-2xl border border-primary/20 hover:shadow-primary/20 transition-shadow duration-500">
                            {/* Placeholder for About Image */}
                            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/40 to-secondary/20">
                                <span className="font-playfair text-2xl opacity-50">Interior Shot</span>
                            </div>
                        </div>
                    </ScrollReveal>
                </section>

                {/* Section 2: Chef */}
                <ScrollReveal width="100%">
                    <section className="bg-primary/5 rounded-3xl p-8 md:p-16 mb-24 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                        <div className="relative z-10 flex flex-col md:flex-row-reverse gap-12 items-center">
                            <div className="w-full md:w-1/3 aspect-[3/4] bg-secondary/20 rounded-xl relative overflow-hidden shadow-lg border border-secondary/30">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                {/* Placeholder chef */}
                                <div className="absolute bottom-4 left-4">
                                    <h3 className="text-2xl font-playfair font-bold text-white">Elena Rossi</h3>
                                    <p className="text-sm font-outfit text-white/80">Executive Chef</p>
                                </div>
                            </div>
                            <div className="w-full md:w-2/3 space-y-6">
                                <h2 className="text-4xl font-playfair font-bold text-primary">The Visionary</h2>
                                <p className="text-lg font-outfit leading-relaxed">
                                    Chef Elena Rossi brings over 15 years of experience from Michelin-starred kitchens across Europe. Her philosophy is "root to stem" cooking—using every part of the plant to minimize waste while maximizing flavor.
                                </p>
                                <p className="text-lg font-outfit leading-relaxed">
                                    "Nature provides the perfect ingredients; my job is simply not to ruin them."
                                </p>
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

                {/* Values */}
                <section className="text-center space-y-12">
                    <ScrollReveal width="100%">
                        <h2 className="text-4xl font-playfair font-bold text-primary">Our Values</h2>
                    </ScrollReveal>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Sustainability", desc: "Zero-waste kitchens and eco-friendly sourcing." },
                            { title: "Community", desc: "Supporting local artisans and farmers." },
                            { title: "Excellence", desc: "Uncompromising quality in every dish." }
                        ].map((val, idx) => (
                            <ScrollReveal key={idx} delay={idx * 0.1} width="100%">
                                <div className="p-8 border border-primary/10 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 h-full">
                                    <h3 className="text-2xl font-playfair font-bold text-secondary mb-4">{val.title}</h3>
                                    <p className="font-outfit opacity-80">{val.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
