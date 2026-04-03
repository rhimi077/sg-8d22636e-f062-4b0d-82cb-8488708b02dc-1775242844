import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="font-serif text-4xl md:text-6xl font-bold leading-tight">
            Ready to Start Your
            <br />
            Afghan Adventure?
          </h2>
          <p className="text-xl text-white/90">
            Let us help you plan the perfect journey through Afghanistan's most beautiful destinations
          </p>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-base px-8 h-14 bg-white text-primary hover:bg-white/90 border-0"
          >
            <Link href="/locations">
              Plan My Trip
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}