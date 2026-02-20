import { useEffect, useState } from 'react'
import {
    BarChart3, Users, Calendar, DollarSign,
    TrendingUp, ArrowLeft, Loader2, Hotel,
    MapPin, Plus, Trash2, Edit
} from 'lucide-react'
import api from '../lib/api'
import { toast } from 'sonner'
import ListingForm from '../components/ListingForm'

interface Stats {
    totalBookings: number
    confirmedBookings: number
    totalRevenue: number
    pageViews: number
}

interface AdminDashboardProps {
    onBack: () => void
}

export default function AdminDashboard({ onBack }: AdminDashboardProps) {
    const [stats, setStats] = useState<Stats | null>(null)
    const [bookings, setBookings] = useState<any[]>([])
    const [hotels, setHotels] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'listings'>('overview')
    const [isFormOpen, setIsFormOpen] = useState(false)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        setLoading(true)
        try {
            const [statsRes, bookingsRes, hotelsRes] = await Promise.all([
                api.get('/analytics/dashboard'),
                api.get('/bookings'),
                api.get('/hotels')
            ])
            setStats(statsRes.data)
            setBookings(bookingsRes.data)
            setHotels(hotelsRes.data)
        } catch (error) {
            console.error('Error fetching admin data:', error)
            toast.error('Failed to load dashboard data')
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteHotel = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this listing?')) return
        try {
            await api.delete(`/hotels/${id}`)
            toast.success('Listing removed')
            setHotels(hotels.filter(h => h._id !== id))
        } catch (error) {
            toast.error('Failed to delete listing')
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-10 h-10 animate-spin text-ocean-600" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="section-padding">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <button
                            onClick={onBack}
                            className="flex items-center gap-2 text-ocean-600 font-medium mb-2 hover:translate-x-[-4px] transition-transform"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to Site
                        </button>
                        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-500 text-sm">Real-time analytics and management for Kilifi Tourism</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 transition-colors"
                        >
                            <Plus className="w-4 h-4" /> Add Listing
                        </button>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: 'Total Revenue', value: `KSh ${stats?.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                        { label: 'Total Bookings', value: stats?.totalBookings, icon: Calendar, color: 'text-ocean-600', bg: 'bg-ocean-50' },
                        { label: 'Page Views', value: stats?.pageViews, icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
                        { label: 'Active Users', value: stats?.totalBookings ? stats.totalBookings + 12 : 12, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="flex gap-4 mb-8 border-b border-gray-200">
                    {[
                        { id: 'overview', label: 'Overview', icon: BarChart3 },
                        { id: 'bookings', label: 'Bookings', icon: Calendar },
                        { id: 'listings', label: 'Hotel Listings', icon: Hotel },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-4 font-medium text-sm transition-colors relative ${activeTab === tab.id ? 'text-ocean-600' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                            {activeTab === tab.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-ocean-600" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {activeTab === 'bookings' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 border-b border-gray-100">
                                    <tr>
                                        <th className="px-6 py-4 text-sm font-semibold text-gray-600">Customer</th>
                                        <th className="px-6 py-4 text-sm font-semibold text-gray-600">Listing</th>
                                        <th className="px-6 py-4 text-sm font-semibold text-gray-600">Dates</th>
                                        <th className="px-6 py-4 text-sm font-semibold text-gray-600">Price</th>
                                        <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {bookings.map((booking, i) => (
                                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-900">{booking.user?.name}</div>
                                                <div className="text-xs text-gray-500">{booking.user?.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-900">{booking.listingId?.name || 'Deleted'}</div>
                                                <div className="text-xs text-gray-500">{booking.listingType}</div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {new Date(booking.checkIn).toLocaleDateString()} {booking.checkOut ? `- ${new Date(booking.checkOut).toLocaleDateString()}` : ''}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                                KSh {booking.totalPrice.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${booking.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                                    }`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'listings' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                            {hotels.map((hotel, i) => (
                                <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                                    <div className="relative h-40">
                                        <img src={hotel.images[0]} className="w-full h-full object-cover" />
                                        <div className="absolute top-2 right-2 flex gap-2">
                                            <button className="p-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-gray-600 hover:text-ocean-600">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteHotel(hotel._id)}
                                                className="p-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-gray-600 hover:text-rose-600"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h4 className="font-bold text-gray-900 mb-1">{hotel.name}</h4>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
                                            <MapPin className="w-3 h-3" /> {hotel.location}
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="font-bold text-ocean-600">KSh {hotel.pricePerNight.toLocaleString()}</span>
                                            <span className="text-gray-500">{hotel.availableRooms} rooms left</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'overview' && (
                        <div className="p-12 text-center">
                            <div className="w-20 h-20 bg-ocean-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <BarChart3 className="w-10 h-10 text-ocean-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Performance Summary</h3>
                            <p className="text-gray-500 max-w-sm mx-auto mb-8">
                                Your platform is growing! You've seen a <span className="text-emerald-600 font-bold">+12%</span> increase in traffic this week.
                            </p>
                            <button
                                onClick={() => setActiveTab('bookings')}
                                className="btn-primary"
                            >
                                View All Bookings
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {isFormOpen && (
                <ListingForm
                    onClose={() => setIsFormOpen(false)}
                    onSuccess={fetchData}
                />
            )}
        </div>
    )
}
