import { useState } from 'react'
import { X, Upload, Plus, Trash2, Loader2, Hotel, MapPin, DollarSign, AlignLeft } from 'lucide-react'
import api from '../lib/api'
import { toast } from 'sonner'

interface ListingFormProps {
    onClose: () => void
    onSuccess: () => void
}

export default function ListingForm({ onClose, onSuccess }: ListingFormProps) {
    const [loading, setLoading] = useState(false)
    const [type, setType] = useState<'Hotel' | 'Tour'>('Hotel')
    const [images, setImages] = useState<File[]>([])
    const [previews, setPreviews] = useState<string[]>([])

    const [formData, setFormData] = useState({
        name: '',
        title: '',
        description: '',
        location: '',
        pricePerNight: '',
        price: '',
        availableRooms: '1',
        maxGroupSize: '10',
        duration: '',
        amenities: '', // Will be split by comma
    })

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files)
            setImages(prev => [...prev, ...newFiles])

            const newPreviews = newFiles.map(file => URL.createObjectURL(file))
            setPreviews(prev => [...prev, ...newPreviews])
        }
    }

    const removeImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index))
        setPreviews(prev => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const data = new FormData()

            // Add common fields
            data.append('description', formData.description)
            data.append('location', formData.location)

            if (type === 'Hotel') {
                data.append('name', formData.name)
                data.append('pricePerNight', formData.pricePerNight)
                data.append('availableRooms', formData.availableRooms)
                // Split amenities and append each
                formData.amenities.split(',').forEach(item => {
                    data.append('amenities[]', item.trim())
                })
            } else {
                data.append('title', formData.title)
                data.append('price', formData.price)
                data.append('duration', formData.duration)
                data.append('maxGroupSize', formData.maxGroupSize)
            }

            // Add images
            images.forEach(image => {
                data.append('images', image)
            })

            const endpoint = type === 'Hotel' ? '/hotels' : '/tours'
            await api.post(endpoint, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            })

            toast.success(`${type} listing created!`)
            onSuccess()
            onClose()
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to create listing')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-300">
                <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center z-10">
                    <div>
                        <h3 className="font-display text-2xl font-bold text-gray-900">Add New Listing</h3>
                        <div className="flex gap-4 mt-2">
                            <button
                                onClick={() => setType('Hotel')}
                                className={`text-sm font-medium px-3 py-1 rounded-full transition-colors ${type === 'Hotel' ? 'bg-ocean-100 text-ocean-700' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                Hotel
                            </button>
                            <button
                                onClick={() => setType('Tour')}
                                className={`text-sm font-medium px-3 py-1 rounded-full transition-colors ${type === 'Tour' ? 'bg-ocean-100 text-ocean-700' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                Tour
                            </button>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-6 h-6 text-gray-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Hotel className="w-4 h-4 text-ocean-600" />
                                {type === 'Hotel' ? 'Hotel Name' : 'Tour Title'}
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                                placeholder={type === 'Hotel' ? 'e.g. Silver Palm Resort' : 'e.g. Sunset Dhow Cruise'}
                                value={type === 'Hotel' ? formData.name : formData.title}
                                onChange={(e) => setFormData({ ...formData, [type === 'Hotel' ? 'name' : 'title']: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-ocean-600" />
                                Location
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                                placeholder="e.g. Kilifi Creek"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-ocean-600" />
                                Price (KSh)
                            </label>
                            <input
                                type="number"
                                required
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                                placeholder="25000"
                                value={type === 'Hotel' ? formData.pricePerNight : formData.price}
                                onChange={(e) => setFormData({ ...formData, [type === 'Hotel' ? 'pricePerNight' : 'price']: e.target.value })}
                            />
                        </div>

                        {type === 'Hotel' ? (
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Available Rooms</label>
                                <input
                                    type="number"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                                    value={formData.availableRooms}
                                    onChange={(e) => setFormData({ ...formData, availableRooms: e.target.value })}
                                />
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Duration</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                                    placeholder="e.g. 3 hours"
                                    value={formData.duration}
                                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                />
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <AlignLeft className="w-4 h-4 text-ocean-600" />
                            Description
                        </label>
                        <textarea
                            required
                            rows={3}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none resize-none"
                            placeholder="Tell visitors about this place..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Amenities / Features (Comma separated)</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-ocean-500 outline-none"
                            placeholder="e.g. WiFi, Pool, Breakfast, Parking"
                            value={formData.amenities}
                            onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                        />
                    </div>

                    {/* Image Upload Area */}
                    <div className="space-y-4">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Upload className="w-4 h-4 text-ocean-600" />
                            Upload Photos
                        </label>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {previews.map((src, i) => (
                                <div key={i} className="relative aspect-square rounded-xl overflow-hidden group border border-gray-100">
                                    <img src={src} className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(i)}
                                        className="absolute top-2 right-2 p-1 bg-white/90 rounded-full text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}

                            <label className="aspect-square flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl hover:border-ocean-400 hover:bg-ocean-50/50 cursor-pointer transition-all">
                                <Plus className="w-8 h-8 text-gray-400" />
                                <span className="text-xs text-gray-500 mt-2">Add Photo</span>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 flex items-center justify-center gap-2 mt-4"
                    >
                        {loading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            'Publish Listing'
                        )}
                    </button>
                </form>
            </div>
        </div>
    )
}
