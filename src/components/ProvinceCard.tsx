import Link from "next/link";
import { MapPin, Users, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Province } from "@/lib/provinces";

interface ProvinceCardProps {
  province: Province;
}

export function ProvinceCard({ province }: ProvinceCardProps) {
  return (
    <Card className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300">
      <Link href={`/province/${province.slug}`}>
        <div className="relative h-56 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundImage: `url(${province.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl font-serif font-bold text-white mb-1">
              {province.name}
            </h3>
            <div className="flex items-center gap-2 text-white/90 text-sm">
              <MapPin className="w-4 h-4" />
              <span>{province.capital}</span>
            </div>
          </div>
        </div>
        <CardContent className="p-5">
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {province.description}
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{province.population}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{province.bestTime}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1.5 rounded-full">
              {province.region}
            </span>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}