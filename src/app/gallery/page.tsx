import React from 'react';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
    title: 'Gallery | Green View Restaurant',
    description: 'A visual journey through our dishes and ambience.',
};

const galleryItems = [
    { type: 'interior', color: 'bg-primary/20' },
    { type: 'food', color: 'bg-secondary/20' },
    { type: 'food', color: 'bg-primary/30' },
    { type: 'interior', color: 'bg-secondary/10' },
    { type: 'event', color: 'bg-primary/10' },
    { type: 'food', color: 'bg-secondary/30' },
    { type: 'detail', color: 'bg-primary/25' },
    { type: 'chef', color: 'bg-secondary/25' },
];

export default function GalleryPage() {
    return (
        <div className="min-h-screen pt-32 pb-16 px-6 bg-background text-foreground">
            <ScrollReveal width="100%">
                <h1 className="text-5xl md:text-7xl font-playfair font-bold text-center mb-16 text-primary drop-shadow-sm">
                    Gallery
                </h1>
            </ScrollReveal>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]">
                {galleryItems.map((item, idx) => (
                    <ScrollReveal
                        key={idx}
                        delay={idx * 0.05}
                        width="100%"
                        className={idx === 0 || idx === 7 ? 'md:col-span-2 lg:col-span-2' : ''}
                    >
                        <div
                            className={`w-full h-full relative rounded-xl overflow-hidden hover:scale-[1.02] transition-transform duration-500 shadow-xl group border border-white/5 ${item.color}`}
                        >
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <span className="font-playfair text-xl capitalize text-white drop-shadow-lg">{item.type}</span>
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    );
}
