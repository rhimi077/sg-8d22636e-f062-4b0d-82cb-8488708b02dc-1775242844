import Link from "next/link";
import { MapPin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <MapPin className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <span className="font-serif text-xl font-bold text-foreground">
              Afghan Travel Guide
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/explore" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Explore Map
            </Link>
            <Link href="/provinces" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Provinces
            </Link>
            <Link href="/gallery" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Gallery
            </Link>
            <Link href="/planner" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Travel Planner
            </Link>
            <Link href="/tips" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Travel Tips
            </Link>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              <Link href="/explore" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Explore Map
              </Link>
              <Link href="/provinces" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Provinces
              </Link>
              <Link href="/gallery" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Gallery
              </Link>
              <Link href="/planner" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Travel Planner
              </Link>
              <Link href="/tips" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                Travel Tips
              </Link>
              <Button size="sm" className="bg-primary hover:bg-primary/90 w-full">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}