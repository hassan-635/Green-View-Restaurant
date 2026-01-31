import React from 'react';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
    title: 'Contact Us | Green View Restaurant',
    description: 'Book a table or get in touch with us.',
};

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-32 pb-16 px-6 bg-background text-foreground">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
                {/* Helper text or image */}
                <div className="space-y-8">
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

                {/* Reservation Form */}
                <ScrollReveal direction="left" delay={0.2} width="100%">
                    <div id="reservation" className="bg-white/5 p-8 md:p-12 rounded-2xl border border-primary/20 backdrop-blur-sm shadow-xl hover:border-primary/40 transition-colors duration-300">
                        <h2 className="text-3xl font-playfair font-bold text-secondary mb-8">Make a Reservation</h2>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-primary">Name</label>
                                    <input id="name" type="text" className="w-full bg-background border border-primary/30 rounded-lg px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-foreground placeholder:text-foreground/30" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-bold uppercase tracking-wider text-primary">Email</label>
                                    <input id="email" type="email" className="w-full bg-background border border-primary/30 rounded-lg px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-foreground placeholder:text-foreground/30" placeholder="john@example.com" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="date" className="text-sm font-bold uppercase tracking-wider text-primary">Date</label>
                                    <input id="date" type="date" className="w-full bg-background border border-primary/30 rounded-lg px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="time" className="text-sm font-bold uppercase tracking-wider text-primary">Time</label>
                                    <input id="time" type="time" className="w-full bg-background border border-primary/30 rounded-lg px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="guests" className="text-sm font-bold uppercase tracking-wider text-primary">Guests</label>
                                <select id="guests" className="w-full bg-background border border-primary/30 rounded-lg px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-foreground">
                                    <option>2 People</option>
                                    <option>3 People</option>
                                    <option>4 People</option>
                                    <option>5+ People</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="notes" className="text-sm font-bold uppercase tracking-wider text-primary">Special Requests</label>
                                <textarea id="notes" rows={4} className="w-full bg-background border border-primary/30 rounded-lg px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-foreground placeholder:text-foreground/30" placeholder="Allergies, occasion, etc." />
                            </div>

                            <button type="submit" className="w-full bg-primary text-secondary py-4 rounded-lg font-playfair font-bold text-xl hover:bg-secondary hover:text-primary transition-all duration-300 shadow-lg mt-4 border border-transparent hover:border-primary">
                                Confirm Booking
                            </button>
                        </form>
                    </div>
                </ScrollReveal>
            </div>
        </div>
    );
}
