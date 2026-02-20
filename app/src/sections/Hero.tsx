import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Play } from 'lucide-react'
import api from '../lib/api'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsLoaded(true)
    // Track page view
    api.post('/analytics', { eventType: 'page_view', targetId: 'Home' })
      .catch(err => console.error('Analytics error:', err))
  }, [])

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrollY = window.scrollY
        const parallaxValue = scrollY * 0.4
        imageRef.current.style.transform = `translateY(${parallaxValue}px) scale(1.1)`
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-[120%] -top-[10%] transition-transform duration-100"
        style={{ willChange: 'transform' }}
      >
        <img
          src="https://images.unsplash.com/photo-1544123089-18214ec375a3?auto=format&fit=crop&q=80&w=1920"
          alt="Watamu Beach Aerial View"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      {/* Animated Wave SVG at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full section-padding pt-24">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
          >
            <MapPin className="w-4 h-4 text-teal-300" />
            <span className="text-white/90 text-sm font-medium">Kenya's Coastal Paradise</span>
          </div>

          {/* Headline */}
          <h1
            className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            Discover the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-200">
              Hidden Paradise
            </span>{' '}
            of Coastal Kenya
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed transition-all duration-700 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            Experience pristine beaches, rich Swahili culture, and unforgettable adventures
            in Kilifi County — where turquoise waters meet golden sands.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            <button
              onClick={() => scrollToSection('#destinations')}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-ocean-600 text-white font-medium rounded-full transition-all duration-300 hover:bg-ocean-700 hover:shadow-coastal-lg hover:-translate-y-1"
            >
              Explore Destinations
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => scrollToSection('#contact')}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md text-white font-medium rounded-full border border-white/30 transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
            >
              <Play className="w-5 h-5" />
              Plan Your Visit
            </button>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-3 gap-6 mt-16 max-w-lg transition-all duration-700 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            {[
              { value: '5+', label: 'Destinations' },
              { value: '20+', label: 'Activities' },
              { value: '700+', label: 'Years History' },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center sm:text-left"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-10 w-20 h-20 bg-teal-400/20 rounded-full blur-2xl animate-float" />
      <div className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-ocean-400/20 rounded-full blur-3xl animate-float animation-delay-200" />
      <div className="absolute top-1/3 left-10 w-16 h-16 bg-cyan-300/20 rounded-full blur-xl animate-float animation-delay-400" />
    </section>
  )
}
