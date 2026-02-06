"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import gsap from "gsap";
import { motion } from "framer-motion";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // GSAP animation for mobile menu
    useEffect(() => {
        if (isOpen) {
            gsap.to(".mobile-menu", {
                x: 0,
                duration: 0.5,
                ease: "power3.out",
                display: "flex",
            });
            gsap.from(".mobile-link", {
                y: 20,
                opacity: 0,
                stagger: 0.1,
                delay: 0.2,
            });
        } else {
            gsap.to(".mobile-menu", {
                x: "100%",
                duration: 0.5,
                ease: "power3.in",
                onComplete: () => {
                    // careful with display none if we want to animate in again
                }
            });
        }
    }, [isOpen]);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={clsx(
                "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
                scrolled
                    ? "bg-background/80 backdrop-blur-md shadow-lg border-b border-primary/20"
                    : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative w-8 h-8 rounded-full bg-primary flex items-center justify-center overflow-hidden border border-secondary group-hover:scale-105 transition-transform duration-300">
                        <UtensilsCrossed className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="font-playfair font-bold text-2xl text-primary drop-shadow-sm">
                        Green View
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-8 items-center">
                    {navLinks.map((link, i) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                        >
                            <Link
                                href={link.href}
                                className={clsx(
                                    "relative text-lg font-medium transition-colors hover:text-secondary",
                                    pathname === link.href ? "text-secondary" : "text-foreground"
                                )}
                            >
                                {link.name}
                                {pathname === link.href && (
                                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-secondary rounded-full" />
                                )}
                            </Link>
                        </motion.div>
                    ))}
                </div>


                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-primary z-50 relative"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={clsx(
                    "mobile-menu fixed top-0 right-0 h-screen w-full bg-background/95 backdrop-blur-xl flex-col items-center justify-center gap-8 z-40 transform translate-x-full", // Start off-screen
                    !isOpen && "hidden" // Helper to hide when fully closed if needed, but GSAP handles it mostly. We keep hidden logic for accessibility maybe? better to let GSAP handle x
                )}
                style={{ display: isOpen ? 'flex' : 'none' }} // Simple toggle for now, let GSAP handle animation if possible or just use CSS classes
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="mobile-link text-3xl font-playfair font-bold text-foreground hover:text-secondary transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}

            </div>
        </motion.nav>
    );
}
