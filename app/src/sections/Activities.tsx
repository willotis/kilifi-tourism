import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Fish, Sailboat, Utensils, Ship, Bird } from 'lucide-react'

const activities = [
  {
    id: 1,
    name: 'Snorkeling',
    description: 'Discover vibrant coral reefs and colorful marine life in crystal-clear waters.',
    image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=60&w=800',
    icon: Fish,
    color: 'bg-cyan-500',
    price: 'From KSh 5,800',
  },
  {
    id: 2,
    name: 'Dolphin Watching',
    description: 'Witness playful dolphins in their natural habitat on an unforgettable boat tour.',
    image: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&q=60&w=800',
    icon: Sailboat,
    color: 'bg-blue-500',
    price: 'From KSh 7,800',
  },
  {
    id: 3,
    name: 'Deep Sea Fishing',
    description: 'Experience thrilling deep-sea fishing adventures with professional guides.',
    image: 'https://images.unsplash.com/photo-1641315589139-497ba880a42e?auto=format&fit=crop&q=60&w=800',
    icon: Ship,
    color: 'bg-indigo-500',
    price: 'From KSh 15,600',
  },
  {
    id: 4,
    name: 'Cultural Tours',
    description: 'Immerse yourself in rich Swahili culture, traditions, and local communities.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=60&w=800',
    icon: Utensils,
    color: 'bg-amber-500',
    price: 'From KSh 4,500',
  },
  {
    id: 5,
    name: 'Boat Rides',
    description: 'Explore mangrove creeks and coastal waterways on scenic boat excursions.',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=60&w=800',
    icon: Sailboat,
    color: 'bg-emerald-500',
    price: 'From KSh 5,200',
  },
  {
    id: 6,
    name: 'Bird Watching',
    description: 'Spot rare and exotic bird species in their natural coastal habitats.',
    image: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=60&w=800',
    icon: Bird,
    color: 'bg-rose-500',
    price: 'From KSh 3,900',
  },
]

export default function Activities() {
  const [isVisible, setIsVisible] = useState(false)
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
      id="activities"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-ocean-100 rounded-full blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-teal-100 rounded-full blur-3xl translate-x-1/2" />
      </div>

      <div className="relative w-full section-padding">
        {/* Section Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-ocean-100 text-ocean-700 text-sm font-medium rounded-full mb-4">
              Adventure Awaits
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Unforgettable{' '}
              <span className="text-gradient">Activities</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Whether you seek adventure or relaxation, Kilifi County offers experiences
              for every traveler
            </p>
          </div>

          <button className="btn-secondary self-start lg:self-auto">
            View All Activities
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>

        {/* Activities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {activities.map((activity, index) => (
            <div
              key={activity.id}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-coastal-lg transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              style={{
                transitionDelay: `${index * 100}ms`,
                perspective: '1000px',
              }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Price Tag */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-900">
                  {activity.price}
                </div>

                {/* Icon */}
                <div className={`absolute bottom-4 left-4 w-12 h-12 ${activity.color} rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  <activity.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2 group-hover:text-ocean-600 transition-colors">
                  {activity.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {activity.description}
                </p>

                <button className="inline-flex items-center gap-2 text-ocean-600 font-medium text-sm group/btn">
                  Book Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 bg-gradient-to-r from-ocean-600 to-teal-600 rounded-3xl p-8 lg:p-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="font-display text-2xl lg:text-3xl font-bold text-white mb-2">
                Ready for Your Adventure?
              </h3>
              <p className="text-white/80">
                Book your activities now and get 15% off on your first booking
              </p>
            </div>
            <button className="px-8 py-4 bg-white text-ocean-600 font-medium rounded-full hover:bg-white/90 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              Start Booking
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
