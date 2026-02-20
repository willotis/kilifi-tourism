import { useState } from 'react'
import { X, Calendar, Users, CreditCard, Loader2 } from 'lucide-react'
import api from '../lib/api'
import { toast } from 'sonner'

interface BookingModalProps {
    isOpen: boolean
    onClose: () => void
    listingId: string
    listingName: string
    listingType: 'Hotel' | 'Tour'
    price: number
}

export default function BookingModal({ isOpen, onClose, listingId, listingName, listingType, price }: BookingModalProps) {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        checkIn: '',
        checkOut: '',
        guests: 1,
        phoneNumber: '',
    })

    if (!isOpen) return null

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const userInfo = localStorage.getItem('userInfo')
        if (!userInfo) {
            toast.error('Please login to book')
            return
        }

        setLoading(true)
        try {
            const bookingData = {
                listingType,
                listingId,
                checkIn: formData.checkIn,
                checkOut: formData.checkOut,
                guests: formData.guests,
                totalPrice: price * (formData.guests || 1), // Simplistic calculation
            }

            const { data: booking } = await api.post('/bookings', bookingData)

            // Trigger M-Pesa STK Push
            await api.post('/payments/stkpush', {
                bookingId: booking._id,
                phoneNumber: formData.phoneNumber
            })

            toast.success('STK Push sent! Please enter your PIN on your phone.')
            onClose()
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Transaction failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in duration-300">
                {/* Header */}
                <div className="p-6 bg-ocean-600 text-white flex justify-between items-center">
                    <div>
                        <h3 className="font-display text-xl font-bold">Book {listingName}</h3>
                        <p className="text-ocean-100 text-sm">Secure your spot in paradise</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-ocean-600" />
                                {listingType === 'Hotel' ? 'Check In' : 'Tour Date'}
                            </label>
                            <input
                                type="date"
                                required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                                value={formData.checkIn}
                                onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                            />
                        </div>
                        {listingType === 'Hotel' && (
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-ocean-600" />
                                    Check Out
                                </label>
                                <input
                                    type="date"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                                    value={formData.checkOut}
                                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                                />
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Users className="w-4 h-4 text-ocean-600" />
                            Number of Guests
                        </label>
                        <input
                            type="number"
                            min="1"
                            required
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                            value={formData.guests}
                            onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <span className="w-4 h-4 flex items-center justify-center font-bold text-ocean-600">S</span>
                            M-Pesa Phone Number
                        </label>
                        <input
                            type="tel"
                            required
                            placeholder="e.g. 0712345678"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                            value={formData.phoneNumber}
                            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        />
                        <p className="text-[10px] text-gray-400">Payment will be initiated via STK Push</p>
                    </div>

                    <div className="bg-ocean-50 p-4 rounded-2xl flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                                <CreditCard className="w-5 h-5 text-ocean-600" />
                            </div>
                            <span className="text-sm text-gray-600">Estimate Total</span>
                        </div>
                        <div className="text-right">
                            <div className="text-xl font-bold text-gray-900">
                                KSh {(price * (formData.guests || 1)).toLocaleString()}
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            'Confirm Booking'
                        )}
                    </button>
                </form>
            </div>
        </div>
    )
}
