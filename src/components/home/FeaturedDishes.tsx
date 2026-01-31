import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

const dishes = [
    {
        id: 1,
        name: "Truffle Mushroom Risotto",
        price: "$28",
        description: "Arborio rice, wild mushrooms, black truffle oil, parmesan crisp.",
        image: "/images/dish1.jpg", // Placeholder
    },
    {
        id: 2,
        name: "Pan-Seared Sea Bass",
        price: "$34",
        description: "Sustainable sea bass, asparagus, lemon butter sauce, herb puree.",
        image: "/images/dish2.jpg",
    },
    {
        id: 3,
        name: "Herb-Crusted Lamb Rack",
        price: "$42",
        description: "New Zealand lamb, rosemary crust, fondant potato, red wine jus.",
        image: "/images/dish3.jpg",
    },
];

export default function FeaturedDishes() {
    return (
        <section className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-6">
                <ScrollReveal width="100%">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h3 className="text-primary font-outfit uppercase tracking-widest mb-2">Our Menu</h3>
                            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground">Chef's Highlights</h2>
                        </div>
                        <Link href="/menu" className="hidden md:flex items-center gap-2 text-secondary hover:text-primary transition-colors font-outfit font-bold uppercase tracking-wide group">
                            View Full Menu <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {dishes.map((dish, idx) => (
                        <ScrollReveal key={dish.id} delay={idx * 0.1} width="100%">
                            <div className="group cursor-pointer">
                                {/* Image Placeholder */}
                                <div className="aspect-[4/3] bg-accent/10 rounded-2xl mb-6 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
                                    {/* Using a simple div instead of Image to avoid Next/Image complexity without real images. 
                          In production we would use <Image /> */}
                                    <div className="w-full h-full flex items-center justify-center text-primary/40 font-playfair text-xl bg-accent/5">
                                        Dish Image
                                    </div>
                                </div>

                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-2xl font-playfair font-bold text-foreground group-hover:text-secondary transition-colors">{dish.name}</h3>
                                    <span className="text-xl font-outfit font-bold text-secondary">{dish.price}</span>
                                </div>
                                <p className="font-outfit text-accent/70 leading-relaxed">{dish.description}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/menu" className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors font-outfit font-bold uppercase tracking-wide">
                        View Full Menu <ArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
}
