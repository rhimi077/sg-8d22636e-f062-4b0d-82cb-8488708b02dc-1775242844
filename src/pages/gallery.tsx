import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { useState } from "react";
import { X, ZoomIn, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryImages = [
  { id: 1, url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Band-e_Amir_lakes.jpg/1200px-Band-e_Amir_lakes.jpg", title: "Band-e-Amir Lakes", category: "Nature" },
  { id: 2, url: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=1200", title: "Mountain Landscape", category: "Nature" },
  { id: 3, url: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?q=80&w=1200", title: "Bamiyan Valley", category: "Heritage" },
  { id: 4, url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200", title: "Panjshir Valley", category: "Nature" },
  { id: 5, url: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1200", title: "Historic Architecture", category: "Heritage" },
  { id: 6, url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200", title: "Mountain Forest", category: "Nature" },
  { id: 7, url: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=1200", title: "Mountain Peaks", category: "Nature" },
  { id: 8, url: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?q=80&w=1200", title: "Desert Landscape", category: "Nature" },
  { id: 9, url: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=1200", title: "Traditional Market", category: "Culture" },
];

const categories = ["All", "Nature", "Heritage", "Culture"];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <>
      <SEO 
        title="Image Gallery - Afghan Travel Guide"
        description="Browse stunning photography showcasing Afghanistan's natural beauty, historic sites, and cultural heritage."
        image="/og-image.png"
      />
      
      <Navigation />
      
      <main className="pt-24 pb-16 min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <ImageIcon className="w-4 h-4" />
              <span>Photo Gallery</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Explore Afghanistan in Pictures
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              High-quality photography capturing the essence of Afghanistan's breathtaking landscapes and rich cultural heritage
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === activeCategory ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={category === activeCategory ? "bg-primary" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="font-semibold">{image.title}</p>
                  <p className="text-sm text-white/80">{image.category}</p>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
            />
            <div className="text-center mt-4 text-white">
              <h3 className="text-2xl font-bold mb-1">{selectedImage.title}</h3>
              <p className="text-white/70">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}