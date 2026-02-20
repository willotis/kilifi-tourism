import { useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=60&w=600',
    title: 'Pristine Beaches',
    category: 'Nature'
  },
  {
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=60&w=600',
    title: 'Coastal Culture',
    category: 'Culture'
  },
  {
    url: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&q=60&w=600',
    title: 'Marine Adventure',
    category: 'Activities'
  },
  {
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=60&w=600',
    title: 'Luxury Resorts',
    category: 'Stay'
  },
  {
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=60&w=600',
    title: 'Sunset Views',
    category: 'Nature'
  },
  {
    url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=60&w=600',
    title: 'Kilifi Creek',
    category: 'Nature'
  }
]

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="section-padding">
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 bg-sand-100 text-sand-700 text-sm font-medium rounded-full mb-4">
            Visual Journey
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Capturing the <span className="text-gradient">Spirit of Kilifi</span>
          </h2>
          <p className="text-gray-600 text-lg">
            A glimpse into the breathtaking landscapes, vibrant culture, and unforgettable
            moments that await you on Kenya's most beautiful coast.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl aspect-[4/3] transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-sand-300 text-xs font-medium uppercase tracking-wider mb-1">{image.category}</span>
                <h3 className="text-white font-display text-xl font-bold mb-2">{image.title}</h3>
                <div className="flex items-center text-white/80 text-sm">
                  <Maximize2 className="w-4 h-4 mr-2" />
                  View Larger
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10 animate-fade-in">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Full size"
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scale-in"
          />
        </div>
      )}
    </section>
  )
}
