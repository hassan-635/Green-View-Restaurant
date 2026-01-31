import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CTABanner() {
    return (
        <section className="py-32 bg-background relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none" /> {/* Optional Texture */}

            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                <ScrollReveal width="100%" direction="up">
                    <h2 className="text-5xl md:text-7xl font-playfair font-bold text-foreground mb-8 leading-tight">
                        Ready to Experience <br /> <span className="text-primary">Nature's Finest?</span>
                    </h2>
                </ScrollReveal>
                <ScrollReveal width="100%" delay={0.1} direction="up">
                    <p className="text-xl md:text-2xl font-outfit text-accent/80 mb-12 max-w-2xl mx-auto">
                        Book your table today and immerse yourself in an unforgettable dining journey.
                    </p>
                </ScrollReveal>
                <ScrollReveal width="100%" delay={0.2} direction="up">
                    <Link href="/contact#reservation">
                        <button className="px-12 py-5 bg-secondary text-primary rounded-full font-bold text-xl hover:bg-primary hover:text-secondary transition-all duration-300 shadow-2xl transform hover:scale-105">
                            Reserve Your Table
                        </button>
                    </Link>
                </ScrollReveal>
            </div>
        </section>
    );
}
