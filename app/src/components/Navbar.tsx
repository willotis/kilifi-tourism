import { useState, useEffect } from 'react'
import { Menu, X, MapPin, Compass, Palmtree, Home, Mail } from 'lucide-react'

interface NavbarProps {
  isScrolled: boolean
  onLoginClick: () => void
  onAdminClick: () => void
  isAdminView: boolean
  onLogout: () => void
}

const navLinks = [
  { name: 'Destinations', href: '#destinations', icon: MapPin },
  { name: 'Activities', href: '#activities', icon: Compass },
  { name: 'Gallery', href: '#gallery', icon: Compass }, // Reuse Compass or find another
  { name: 'Culture', href: '#culture', icon: Palmtree },
  { name: 'Stay', href: '#accommodation', icon: Home },
  { name: 'Contact', href: '#contact', icon: Mail },
]

export default function Navbar({ isScrolled, onLoginClick, onAdminClick, isAdminView, onLogout }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [userInfo, setUserInfo] = useState<any>(null)

  useEffect(() => {
    const info = localStorage.getItem('userInfo')
    if (info) setUserInfo(JSON.parse(info))
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.replace('#', ''))
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-lg py-3'
          : 'bg-transparent py-5'
          }`}
      >
        <div className="w-full section-padding">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-2 group"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isScrolled ? 'bg-ocean-600' : 'bg-white/20 backdrop-blur-sm'
                }`}>
                <Palmtree className={`w-5 h-5 ${isScrolled ? 'text-white' : 'text-white'}`} />
              </div>
              <span className={`font-display font-semibold text-xl transition-colors duration-300 ${isScrolled ? 'text-ocean-900' : 'text-white'
                }`}>
                Kilifi County
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 group ${isScrolled
                    ? 'text-gray-700 hover:text-ocean-600 hover:bg-ocean-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                    } ${activeSection === link.href.replace('#', '') ? 'bg-ocean-100 text-ocean-700' : ''}`}
                >
                  {link.name}
                  <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-4 ${isScrolled ? 'bg-ocean-500' : 'bg-white'
                    }`} />
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-3">
              {userInfo?.role === 'admin' && !isAdminView && (
                <button
                  onClick={onAdminClick}
                  className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${isScrolled
                    ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                    : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  Admin Panel
                </button>
              )}

              {!userInfo ? (
                <button
                  onClick={onLoginClick}
                  className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${isScrolled
                    ? 'bg-ocean-600 text-white hover:bg-ocean-700'
                    : 'bg-white text-ocean-700 hover:bg-white/90'
                    }`}
                >
                  Sign In
                </button>
              ) : (
                <button
                  onClick={onLogout}
                  className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${isScrolled
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                >
                  Logout
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
                }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
          <div className="flex flex-col h-full pt-20 pb-6 px-6">
            <div className="flex-1 space-y-2">
              {navLinks.map((link, index) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="w-full flex items-center gap-4 px-4 py-4 text-left text-gray-700 hover:text-ocean-600 hover:bg-ocean-50 rounded-xl transition-all duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <link.icon className="w-5 h-5" />
                  <span className="font-medium">{link.name}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollToSection('#contact')}
              className="w-full py-4 bg-ocean-600 text-white font-medium rounded-xl hover:bg-ocean-700 transition-colors"
            >
              Plan Your Visit
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
