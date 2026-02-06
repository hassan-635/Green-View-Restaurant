import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";

export default function Footer() {
    return (
        <footer className="bg-primary text-accent pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Brand & Bio */}
                <ScrollReveal width="100%">
                    <div className="space-y-4">
                        <h3 className="text-3xl font-playfair font-bold text-secondary">Green View</h3>
                        <p className="text-accent/80 font-outfit max-w-sm">
                            Experience the harmony of organic luxury and culinary excellence.
                            Fresh ingredients, immersive atmosphere, and unforgettable moments.
                        </p>
                        <div className="flex gap-4 pt-4">
                            <a href="#" className="hover:text-secondary transition-colors"><Instagram /></a>
                            <a href="#" className="hover:text-secondary transition-colors"><Facebook /></a>
                            <a href="#" className="hover:text-secondary transition-colors"><Twitter /></a>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Quick Links */}
                <ScrollReveal width="100%" delay={0.1}>
                    <div>
                        <h4 className="text-xl font-playfair font-bold text-secondary mb-6">Quick Links</h4>
                        <ul className="space-y-3 font-outfit">
                            <li><Link href="/" className="hover:text-secondary transition-colors">Home</Link></li>
                            <li><Link href="/menu" className="hover:text-secondary transition-colors">Our Menu</Link></li>
                            <li><Link href="/about" className="hover:text-secondary transition-colors">Our Story</Link></li>
                            <li><Link href="/gallery" className="hover:text-secondary transition-colors">Gallery</Link></li>
                            <li><Link href="/contact" className="hover:text-secondary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>
                </ScrollReveal>

                {/* Contact info */}
                <ScrollReveal width="100%" delay={0.2}>
                    <div>
                        <h4 className="text-xl font-playfair font-bold text-secondary mb-6">Contact Us</h4>
                        <ul className="space-y-4 font-outfit text-accent/80">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-secondary shrink-0" />
                                <span>123 Nature Boulevard, <br />Green City, NY 10012</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-secondary shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>

                        </ul>
                    </div>
                </ScrollReveal>
            </div>

            <ScrollReveal width="100%" direction="none" delay={0.3}>
                <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-accent/20 text-center text-accent/60 font-outfit text-sm">
                    <p>&copy; {new Date().getFullYear()} Green View Restaurant. All rights reserved.</p>
                </div>
            </ScrollReveal>
        </footer>
    );
}
