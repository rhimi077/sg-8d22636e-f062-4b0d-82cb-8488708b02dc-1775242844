import { MapPin } from "lucide-react";

const provinces = [
  { name: "Bamiyan", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", highlights: "Band-e-Amir, Buddha Statues" },
  { name: "Herat", image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&q=80", highlights: "Ancient Citadel, Blue Mosque" },
  { name: "Panjshir", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", highlights: "Green Valleys, Mountains" },
  { name: "Nuristan", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80", highlights: "Alpine Forests, Culture" },
  { name: "Kandahar", image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&q=80", highlights: "Friday Mosque, History" },
  { name: "Balkh", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80", highlights: "Ancient City, Silk Road" },
];

export function PopularProvinces() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Popular Provinces
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore diverse regions, each with unique landscapes and heritage
          </p>
        </div>

        {/* Provinces Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {provinces.map((province, index) => (
            <div
              key={province.name}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${province.image}')` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span className="text-accent text-sm font-medium">Province</span>
                </div>
                <h3 className="font-serif text-3xl font-bold text-white mb-2">
                  {province.name}
                </h3>
                <p className="text-white/80 text-sm">
                  {province.highlights}
                </p>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 rounded-2xl transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}