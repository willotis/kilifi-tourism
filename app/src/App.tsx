import { useEffect, useState, useRef } from 'react'
import './App.css'
import { Toaster } from 'sonner'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Introduction from './sections/Introduction'
import Destinations from './sections/Destinations'
import Gallery from './sections/Gallery'
import Activities from './sections/Activities'
import Culture from './sections/Culture'
import Accommodation from './sections/Accommodation'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import AdminDashboard from './sections/AdminDashboard'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isAdminView, setIsAdminView] = useState(false)
  const [user, setUser] = useState<any>(null)
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const info = localStorage.getItem('userInfo')
    if (info) setUser(JSON.parse(info))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('userInfo')
    setUser(null)
    setIsAdminView(false)
    window.location.reload()
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up')
          entry.target.classList.remove('opacity-0', 'translate-y-6')
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll('.animate-on-scroll')
    animatedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={mainRef} className="min-h-screen bg-white overflow-x-hidden">
      <Toaster position="top-right" richColors />
      <Navbar
        isScrolled={isScrolled}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onAdminClick={() => setIsAdminView(true)}
        onLogout={handleLogout}
        isAdminView={isAdminView}
      />

      {isAdminView ? (
        <AdminDashboard onBack={() => setIsAdminView(false)} />
      ) : (
        <main>
          <Hero />
          <Introduction />
          <Destinations />
          <Gallery />
          <Activities />
          <Culture />
          <Accommodation />
          <Testimonials />
          <Contact />
          <Footer />
        </main>
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => window.location.reload()}
      />
    </div>
  )
}

export default App
