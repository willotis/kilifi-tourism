import { useEffect, useRef, useState } from 'react'
import { Compass, Users, Calendar, Heart } from 'lucide-react'

const stats = [
  { icon: Compass, value: '5', label: 'Destinations', suffix: '+' },
  { icon: Users, value: '50', label: 'Activities', suffix: 'K+' },
  { icon: Calendar, value: '700', label: 'Years of History', suffix: '+' },
  { icon: Heart, value: '100', label: 'Happy Visitors', suffix: 'K+' },
]

export default function Introduction() {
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
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-ocean-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative w-full section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div
            className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
          >
            <span className="inline-block px-4 py-1.5 bg-ocean-100 text-ocean-700 text-sm font-medium rounded-full mb-4">
              About Kilifi County
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Welcome to{' '}
              <span className="text-gradient">Kilifi County</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Located on the stunning Kenyan coast, Kilifi County is a treasure trove of natural
              beauty, cultural heritage, and warm hospitality. From the world-renowned Watamu
              Marine National Park to the historic Gede Ruins, every corner tells a story of
              paradise found.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Whether you're seeking adventure in our pristine waters, exploring ancient Swahili
              culture, or simply unwinding on our sun-kissed beaches, Kilifi offers an
              unforgettable experience for every traveler.
            </p>

            <button
              onClick={() => document.querySelector('#destinations')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Explore Destinations
            </button>
          </div>

          {/* Images Grid */}
          <div
            className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
          >
            <div className="relative grid grid-cols-2 gap-4">
              {/* Main Image */}
              <div className="col-span-2 relative rounded-2xl overflow-hidden shadow-coastal-lg group">
                <img
                  src="https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&q=60&w=1000"
                  alt="Traditional Dhow Boat"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-64 sm:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-medium">Traditional Dhow Sailing</p>
                  <p className="text-sm text-white/70">Experience authentic coastal culture</p>
                </div>
              </div>

              {/* Secondary Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-coastal group -mt-8 ml-4">
                <img
                  src="https://images.unsplash.com/photo-1590418606746-018840fb9cd0?auto=format&fit=crop&q=60&w=600"
                  alt="Beach Canoes"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Decorative Element */}
              <div className="relative flex items-center justify-center">
                <div className="w-full h-48 sm:h-56 bg-gradient-to-br from-ocean-100 to-teal-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-4xl font-display font-bold text-ocean-600 mb-1">25°C</div>
                    <div className="text-sm text-ocean-700">Average Temperature</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-coastal-lg p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Top Rated</p>
                  <p className="text-sm text-gray-500">Destination 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 lg:mt-24 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-ocean-50 to-white rounded-2xl p-6 border border-ocean-100 hover:shadow-coastal transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-ocean-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-ocean-600 transition-colors">
                <stat.icon className="w-6 h-6 text-ocean-600 group-hover:text-white transition-colors" />
              </div>
              <div className="font-display text-3xl font-bold text-gray-900 mb-1">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
