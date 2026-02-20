import { useEffect, useRef, useState } from 'react'
import { Utensils, Music, BookOpen, ArrowRight } from 'lucide-react'

const cultureFeatures = [
  {
    icon: BookOpen,
    title: 'Swahili Culture',
    description: 'Experience the unique blend of African, Arab, and European influences that define coastal Kenyan culture.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Utensils,
    title: 'Local Cuisine',
    description: 'Savor authentic Swahili dishes featuring fresh seafood, aromatic spices, and coconut-infused delicacies.',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Music,
    title: 'Traditional Festivals',
    description: 'Join vibrant celebrations that showcase traditional music, dance, and community spirit.',
    color: 'from-rose-500 to-pink-600',
  },
]

export default function Culture() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)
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

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % cultureFeatures.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="culture"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-b from-ocean-50/50 to-white overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative w-full section-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-coastal-lg">
                <img
                  src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=60&w=1000"
                  alt="Swahili Culture"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Floating Cards */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-coastal-lg p-4 animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">700+ Years</p>
                    <p className="text-sm text-gray-500">of Rich Heritage</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-coastal-lg p-4 animate-float animation-delay-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                    <Utensils className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Swahili Cuisine</p>
                    <p className="text-sm text-gray-500">Authentic Flavors</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Images */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="rounded-2xl overflow-hidden shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=60&w=600"
                  alt="Swahili Cuisine"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=60&w=600"
                  alt="Traditional Festival"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
          >
            <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 text-sm font-medium rounded-full mb-4">
              Heritage & Traditions
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Rich Swahili Culture{' '}
              <span className="text-gradient">& Heritage</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Immerse yourself in the vibrant Swahili culture that blends African, Arab, and
              European influences. From intricately carved wooden doors to the melodious sounds
              of taarab music, every aspect tells a story of centuries-old traditions.
            </p>

            {/* Feature Cards */}
            <div className="space-y-4">
              {cultureFeatures.map((feature, index) => (
                <div
                  key={index}
                  className={`group p-5 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${activeFeature === index
                      ? 'border-ocean-200 bg-ocean-50'
                      : 'border-gray-100 bg-white hover:border-ocean-100 hover:bg-ocean-50/50'
                    }`}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-bold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className={`text-gray-600 text-sm leading-relaxed transition-all duration-300 ${activeFeature === index ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0 lg:max-h-20 lg:opacity-100'
                        } overflow-hidden`}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="btn-primary mt-8">
              Explore Cultural Tours
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
