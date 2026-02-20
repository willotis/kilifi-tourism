import { useEffect, useRef, useState } from 'react'
import { Star, MapPin, Wifi, Coffee, Car, Waves, ArrowRight, Check } from 'lucide-react'
import api from '../lib/api'
import BookingModal from '../components/BookingModal'

interface Hotel {
  _id: string;
  name: string;
  description: string;
  location: string;
  pricePerNight: number;
  amenities: string[];
  images: string[];
  rating: number;
  isFeatured: boolean;
  availableRooms: number;
}

export default function Accommodation() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const [selectedListing, setSelectedListing] = useState<{ id: string, name: string, price: number } | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const { data } = await api.get('/hotels')
        setHotels(data)
      } catch (error) {
        console.error('Error fetching hotels:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchHotels()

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

  const amenitiesIcons: Record<string, any> = {
    'Wifi': Wifi,
    'Coffee': Coffee,
    'Car': Car,
    'Waves': Waves,
    'Pool': Waves,
    'Spa': Check,
    'Restaurant': Coffee,
    'Beach Access': Waves
  }

  const handleBookClick = (hotel: Hotel) => {
    setSelectedListing({
      id: hotel._id,
      name: hotel.name,
      price: hotel.pricePerNight
    })
    setIsBookingModalOpen(true)
  }

  return (
    <section
      id="accommodation"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-ocean-50 to-teal-50 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative w-full section-padding">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-700 text-sm font-medium rounded-full mb-4">
            Places to Stay
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Where to{' '}
            <span className="text-gradient">Stay</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Find your perfect accommodation, from luxury resorts to budget-friendly guesthouses
          </p>
        </div>

        {/* Tabs */}
        {!loading && hotels.length > 0 && (
          <div
            className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
          >
            {hotels.map((hotel, index) => (
              <button
                key={hotel._id}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${activeTab === index
                  ? 'bg-ocean-600 text-white shadow-coastal'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {hotel.name}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-ocean-200 border-t-ocean-600 rounded-full animate-spin" />
          </div>
        )}

        {/* Accommodation Cards */}
        <div className="max-w-5xl mx-auto">
          {hotels.map((hotel, index) => (
            <div
              key={hotel._id}
              className={`transition-all duration-500 ${activeTab === index
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4 absolute pointer-events-none'
                } ${isVisible ? '' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="bg-white rounded-3xl shadow-coastal-lg overflow-hidden">
                <div className="grid lg:grid-cols-2">
                  {/* Image */}
                  <div className="relative h-64 lg:h-auto">
                    <img
                      src={hotel.images[0]}
                      alt={hotel.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent lg:bg-gradient-to-l" />

                    {/* Type Badge */}
                    <div className={`absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-white text-sm font-medium`}>
                      {hotel.availableRooms > 0 ? 'Available' : 'Sold Out'}
                    </div>

                    {/* Price Badge */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-3">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-2xl font-bold text-gray-900">KSh {hotel.pricePerNight.toLocaleString()}</span>
                        <span className="text-gray-500 text-sm">/ night</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
                          {hotel.name}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{hotel.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-lg">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="font-semibold text-amber-700">{hotel.rating}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6 line-clamp-3">
                      {hotel.description}
                    </p>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      {hotel.amenities.map((amenity, idx) => {
                        const Icon = amenitiesIcons[amenity] || Check;
                        return (
                          <div
                            key={idx}
                            className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600"
                            title={amenity}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                        )
                      })}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex gap-4">
                      <button
                        className="flex-1 btn-primary"
                        onClick={() => handleBookClick(hotel)}
                      >
                        Book Now
                      </button>
                      <button className="px-6 py-3 border-2 border-gray-200 text-gray-700 font-medium rounded-lg hover:border-ocean-300 hover:text-ocean-600 transition-colors">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
        >
          <button className="inline-flex items-center gap-2 text-ocean-600 font-medium hover:text-ocean-700 transition-colors">
            View All Accommodations
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {selectedListing && (
        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          listingId={selectedListing.id}
          listingName={selectedListing.name}
          listingType="Hotel"
          price={selectedListing.price}
        />
      )}
    </section>
  )
}
