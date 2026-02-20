import { useEffect, useRef, useState } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'Adventure Traveler',
        content: 'Kilifi is a hidden gem! The beaches are pristine, and the cultural experience in the village was something I will never forget. Highly recommend visiting the Creek at sunset.',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
        name: 'David Chen',
        role: 'Digital Nomad',
        content: 'I spent a month working from Kilifi. The community is so welcoming, the food is incredible, and you can\'t beat the coworking vibes near the ocean. A perfect balance.',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
    },
    {
        name: 'Elena Rodriguez',
        role: 'Family Vacation',
        content: 'Our kids loved the Watamu Marine Park. Seeing the turtles and snorkeling in such clear blue water was the highlight of our Kenya trip. Safe, beautiful, and friendly.',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
    }
]

export default function Testimonials() {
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
        <section id="testimonials" ref={sectionRef} className="py-20 lg:py-32 bg-ocean-50/30 overflow-hidden">
            <div className="section-padding">
                <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <span className="inline-block px-4 py-1.5 bg-ocean-100 text-ocean-700 text-sm font-medium rounded-full mb-4">
                        Guest Experiences
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                        Voices of the <span className="text-gradient">Coast</span>
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Hear from travelers who have experienced the magic of Kilifi County.
                        Your adventure starts here.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-coastal transition-all duration-500 transform ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <div className="flex mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                                ))}
                            </div>

                            <div className="relative mb-6">
                                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-ocean-100 -z-10" />
                                <p className="text-gray-600 italic leading-relaxed relative z-10">
                                    "{testimonial.content}"
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-ocean-100"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-ocean-600 font-medium">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
