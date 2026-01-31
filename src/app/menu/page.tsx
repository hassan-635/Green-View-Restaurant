import React from 'react';
import type { Metadata } from 'next';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
    title: 'Menu | Green View Restaurant',
    description: 'Explore our organic and locally sourced menu.',
};

const menuCategories = [
    {
        title: "Starters",
        items: [
            { name: "Organic Bruschetta", price: "$12", description: "Heirloom tomatoes, fresh basil, garlic, balsamic glaze." },
            { name: "Wild Mushroom Soup", price: "$9", description: "Foraged mushrooms, truffle oil, thyme." },
            { name: "Crispy Calamari", price: "$14", description: "Lemon aioli, fresh parsley." }
        ]
    },
    {
        title: "Mains",
        items: [
            { name: "Herb-Crusted Salmon", price: "$28", description: "Quinoa, roasted asparagus, lemon butter sauce." },
            { name: "Grass-Fed Ribeye", price: "$35", description: "Garlic mashed potatoes, seasonal vegetables, red wine reduction." },
            { name: "Truffle Risotto", price: "$24", description: "Arborio rice, black truffle, parmesan crisp." }
        ]
    },
    {
        title: "Desserts",
        items: [
            { name: "Dark Chocolate Fondant", price: "$12", description: "Vanilla bean ice cream, berry coulis." },
            { name: "Lemon Basil Tart", price: "$10", description: "Meringue, candied basil leaf." }
        ]
    },
    {
        title: "Drinks",
        items: [
            { name: "Green View Elixir", price: "$8", description: "Cucumber, mint, lime, agave syrup." },
            { name: "Organic Red Wine", price: "$11", description: "House selection, glass." }
        ]
    }

];

export default function MenuPage() {
    return (
        <div className="min-h-screen pt-32 pb-16 px-6 bg-background text-foreground">
            <div className="max-w-5xl mx-auto">
                <ScrollReveal width="100%">
                    <h1 className="text-5xl md:text-7xl font-playfair font-bold text-center mb-16 text-primary drop-shadow-sm cursor-hover">
                        Our Menu
                    </h1>
                </ScrollReveal>

                <div className="space-y-20">
                    {menuCategories.map((category, idx) => (
                        <section key={category.title} className="space-y-10">
                            <ScrollReveal width="100%" delay={idx * 0.1}>
                                <h2 className="text-3xl md:text-4xl font-playfair font-semibold text-secondary border-b-2 border-primary/20 pb-4 inline-block pr-12 cursor-hover">
                                    {category.title}
                                </h2>
                            </ScrollReveal>
                            <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
                                {category.items.map((item, itemIdx) => (
                                    <ScrollReveal key={item.name} width="100%" delay={itemIdx * 0.05} direction="up">
                                        <div className="flex flex-col gap-3 group relative p-4 rounded-lg hover:bg-white/5 transition-all duration-300 cursor-hover">
                                            <div className="flex justify-between items-baseline border-b border-primary/10 pb-2 border-dashed group-hover:border-solid group-hover:border-secondary/50">
                                                <h3 className="text-xl font-bold font-playfair group-hover:text-secondary transition-colors">
                                                    {item.name}
                                                </h3>
                                                <span className="text-lg font-medium text-secondary tabular-nums">{item.price}</span>
                                            </div>
                                            <p className="text-sm text-foreground/80 font-outfit leading-relaxed">
                                                {item.description}
                                            </p>
                                        </div>
                                    </ScrollReveal>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <div className="mt-24 text-center border-t border-primary/20 pt-8">
                    <p className="text-sm opacity-60 italic font-outfit">
                        * Please inform our staff of any allergies or dietary restrictions. Prices include VAT.
                    </p>
                </div>
            </div>
        </div>
    );
}
