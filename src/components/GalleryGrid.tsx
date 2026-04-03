const galleryImages = [
  { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", title: "Band-e-Amir Lakes" },
  { url: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=600&q=80", title: "Herat Citadel" },
  { url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80", title: "Mountain Valleys" },
  { url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80", title: "Historical Sites" },
  { url: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=600&q=80", title: "Natural Beauty" },
  { url: "https://images.unsplash.com/photo-1580837119756-563d608dd119?w=600&q=80", title: "Cultural Heritage" },
];

export function GalleryGrid() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Photo Gallery
          </h2>
          <p className="text-lg text-muted-foreground">
            A glimpse into Afghanistan's stunning landscapes and rich heritage
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-2xl animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${image.url}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-serif text-lg font-semibold">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}