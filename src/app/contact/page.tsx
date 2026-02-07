import React from 'react';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ContactFloatingIconNoSSR from "@/components/3d/ContactFloatingIconNoSSR";
import FloatingDish from '@/components/3d/FloatingDish';
import FloatingDishNoSSR from '@/components/3d/FloatingDishNoSSR';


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
                <div className="h-[350px] md:h-[600px] relative flex items-center justify-center mt-8 md:mt-0">
                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Circular Border */}
                        <div className="absolute w-[280px] h-[280px] md:w-[500px] md:h-[500px] border border-secondary/30 rounded-full animate-[spin_20s_linear_infinite]" />
                        <div className="absolute w-[300px] h-[300px] md:w-[520px] md:h-[520px] border border-dashed border-secondary/20 rounded-full animate-[spin_30s_linear_infinite_reverse]" />

                        <FloatingDishNoSSR scale={0.8} />
                    </div>
                </div>

            </div>
        </div>
    );
}
