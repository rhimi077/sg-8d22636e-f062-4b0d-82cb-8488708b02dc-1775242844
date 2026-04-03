import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mountain, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-primary/5">
      <div className="container-custom text-center px-4">
        <div className="max-w-2xl mx-auto">
          {/* Icon */}
          <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
            <Mountain className="w-12 h-12 text-primary" />
          </div>

          {/* Error Code */}
          <h1 className="font-serif text-8xl md:text-9xl font-bold gradient-text mb-4">
            404
          </h1>

          {/* Message */}
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Page Not Found
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            The destination you're looking for seems to have wandered off the map. 
            Let's get you back on track.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="mr-2 w-5 h-5" />
                Back to Home
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="outline">
              <Link href="/destinations">
                Explore Destinations
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}