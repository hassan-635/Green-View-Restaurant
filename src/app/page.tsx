import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import FeaturedDishes from "@/components/home/FeaturedDishes";
import Testimonials from "@/components/home/Testimonials";
import CTABanner from "@/components/home/CTA";

export default function Home() {
  return (
    <main className="flex flex-col w-full bg-background overflow-x-hidden">
      <Hero />
      <Features />
      <FeaturedDishes />
      <Testimonials />
      <CTABanner />
      {/* Additional sections will be added here */}
    </main>
  );
}
