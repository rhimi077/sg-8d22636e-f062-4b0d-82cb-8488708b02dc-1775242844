import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Location } from "@/lib/locations";

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 h-full">
      <Link href={`/location/${location.slug}`}>
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundImage: `url('${location.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Category Badge */}
          <Badge className="absolute top-4 left-4 bg-white/95 text-foreground hover:bg-white border-0">
            {location.category}
          </Badge>
          
          {/* Province */}
          <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm">
            <MapPin className="w-3 h-3 text-primary" />
            <span className="text-xs font-medium text-foreground">{location.province}</span>
          </div>
        </div>

        <CardContent className="p-6">
          {/* Title & Rating */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {location.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-foreground">{location.rating}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm line-clamp-2">
            {location.shortDescription}
          </p>
        </CardContent>
      </Link>
    </Card>
  );
}