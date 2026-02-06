import React from 'react';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';
import FloatingDishNoSSR from "@/components/3d/FloatingDishNoSSR";

export const metadata: Metadata = {
    title: 'Contact Us | Green View Restaurant',
    description: 'Book a table or get in touch with us.',
};

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-32 pb-16 px-6 bg-background text-foreground relative overflow-hidden">
            {/* Decorative Background Blobs */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                {/* Contact Info */}
                <div className="space-y-8 relative z-10">
                    <ScrollReveal direction="right">
                        <h1 className="text-5xl md:text-6xl font-playfair font-bold text-primary">Get in Touch</h1>
                        <p className="text-lg font-outfit opacity-80 leading-relaxed mt-4">
                            Whether you're planning a romantic dinner, a family gathering, or a corporate event, we are here to make it unforgettable.
                        </p>
                    </ScrollReveal>

                    <div className="space-y-6 pt-8">
                        <ScrollReveal delay={0.1} direction="right">
                            <div className="flex gap-4 items-start">
                                <div className="w-6 h-6 rounded-full bg-secondary flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-playfair font-bold text-xl">Location</h3>
                                    <p className="opacity-80">123 Nature Lane, Green City, GC 45678</p>
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2} direction="right">
                            <div className="flex gap-4 items-start">
                                <div className="w-6 h-6 rounded-full bg-secondary flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-playfair font-bold text-xl">Hours</h3>
                                    <p className="opacity-80">Tue - Sun: 5pm - 11pm</p>
                                    <p className="opacity-80">Mon: Closed</p>
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.3} direction="right">
                            <div className="flex gap-4 items-start">
                                <div className="w-6 h-6 rounded-full bg-secondary flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-playfair font-bold text-xl">Contact</h3>
                                    <p className="opacity-80">+1 (555) 123-4567</p>
                                    <p className="opacity-80">reservations@greenview.com</p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>

                {/* 3D Dish Container */}
                <ScrollReveal delay={0.2} width="100%" className="h-[500px] relative flex items-center justify-center">
                    <div className="relative w-full h-full">
                        {/* Glow effect specific for the dish container */}
                        <div className="absolute inset-0 bg-secondary/10 rounded-full blur-[60px] scale-75 animate-pulse" />
                        <FloatingDishNoSSR />
                    </div>
                </ScrollReveal>

            </div>
        </div>
    );
}
