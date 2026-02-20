import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Waves, Trees, Landmark, Anchor } from 'lucide-react'

const destinations = [
  {
    id: 1,
    name: 'Watamu Marine National Park',
    description: 'Explore vibrant coral reefs, sea turtles, and diverse marine life in one of Kenya\'s most pristine marine protected areas.',
    image: 'https://images.unsplash.com/photo-1544123089-18214ec375a3?auto=format&fit=crop&q=60&w=800',
    icon: Waves,
    color: 'from-cyan-500 to-blue-600',
    features: ['Snorkeling', 'Diving', 'Marine Life'],
  },
  {
    id: 2,
    name: 'Malindi',
    description: 'A historic coastal town blending Swahili culture with Italian influence, featuring beautiful beaches and vibrant markets.',
    image: 'https://images.unsplash.com/photo-1566371484-1d65bb3028d6?auto=format&fit=crop&q=60&w=800',
    icon: Anchor,
    color: 'from-amber-500 to-orange-600',
    features: ['Beaches', 'Markets', 'Nightlife'],
  },
  {
    id: 3,
    name: 'Kilifi Creek',
    description: 'A stunning tidal estuary perfect for boat rides, watersports, and watching the iconic Kilifi Bridge at sunset.',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=60&w=800',
    icon: MapPin,
    color: 'from-emerald-500 to-teal-600',
    features: ['Boat Rides', 'Watersports', 'Sunset Views'],
  },
  {
    id: 4,
    name: 'Arabuko Sokoke Forest',
    description: 'East Africa\'s largest remaining coastal forest, home to rare bird species, elephants, and unique flora.',
    image: 'https://images.unsplash.com/photo-1547970810-dc0eac25ffdd?auto=format&fit=crop&q=60&w=800',
    icon: Trees,
    color: 'from-green-500 to-emerald-600',
    features: ['Bird Watching', 'Nature Trails', 'Wildlife'],
  },
  {
    id: 5,
    name: 'Gede Ruins',
    description: 'Ancient Swahili ruins dating back to the 12th century, offering a glimpse into the region\'s rich historical past.',
    image: 'https://images.unsplash.com/photo-1579623261984-41f9a81d4044?auto=format&fit=crop&q=60&w=800',
    icon: Landmark,
    color: 'from-stone-500 to-amber-700',
    features: ['History', 'Archaeology', 'Culture'],
  },
]

export default function Destinations() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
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
    <section
      id="destinations"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-b from-white to-ocean-50/50 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-ocean-50/50 to-transparent" />

      <div className="relative w-full section-padding">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
            Must-Visit Places
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Explore Our{' '}
            <span className="text-gradient">Destinations</span>
          </h2>
          <p className="text-gray-600 text-lg">
            From pristine marine parks to ancient ruins, discover the diverse attractions
            that make Kilifi County unforgettable
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((destination, index) => (
            <div
              key={destination.id}
              className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-coastal-lg transition-all duration-500 ${index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredCard(destination.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Image */}
              <div className={`relative ${index === 0 ? 'h-80 lg:h-96' : 'h-72'} overflow-hidden`}>
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Icon Badge */}
                <div className={`absolute top-4 left-4 w-10 h-10 rounded-full bg-gradient-to-br ${destination.color} flex items-center justify-center shadow-lg`}>
                  <destination.icon className="w-5 h-5 text-white" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-xl lg:text-2xl font-bold text-white mb-2">
                    {destination.name}
                  </h3>

                  <p className={`text-white/80 text-sm leading-relaxed mb-4 transition-all duration-300 ${hoveredCard === destination.id ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0 lg:opacity-100 lg:max-h-20'
                    } overflow-hidden`}>
                    {destination.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {destination.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Learn More Button */}
                  <button className="inline-flex items-center gap-2 text-white font-medium text-sm group/btn">
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <button className="btn-secondary">
            View All Destinations
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </section>
  )
}
