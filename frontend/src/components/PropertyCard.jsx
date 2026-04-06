import React from 'react';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import useCurrencyStore from '../store/currencyStore';
import { Link } from 'react-router-dom';

export default function PropertyCard({ property }) {
    const { formatPrice } = useCurrencyStore();

    const imageUrl = property.primary_image 
        ? (property.primary_image.startsWith('http') ? property.primary_image : `http://localhost:5000${property.primary_image}`)
        : '/placeholder-house.webp'; // fallback

    return (
        <Link to={`/properties/${property.property_id}`} className="group block bg-[#051124] border border-white/10 rounded-3xl overflow-hidden hover:border-ocean-500/50 transition-all duration-500 shadow-2xl hover:shadow-[0_0_30px_rgba(73,136,196,0.15)] relative">
            
            {/* Top Badge */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className="bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                    {property.type_name || 'Estate'}
                </span>
                {property.listing_status === 'negotiating' && (
                    <span className="bg-orange-500/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]">
                        In Offer
                    </span>
                )}
            </div>

            {/* Image Wrapper */}
            <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#051124] via-transparent to-transparent z-10"></div>
                <img 
                    src={imageUrl} 
                    alt={property.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
            </div>

            {/* Content Container */}
            <div className="p-6 relative z-20 -mt-6">
                
                {/* Price Tag */}
                <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 inline-block transform -translate-y-6 group-hover:-translate-y-8 transition-transform duration-300 shadow-xl">
                    <p className="text-xs text-ocean-400 font-bold uppercase tracking-widest mb-1">Asking Price</p>
                    <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        {formatPrice(property.price_usd)}
                    </p>
                </div>

                {/* Details */}
                <div className="-mt-4">
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-ocean-300 transition-colors">{property.title}</h3>
                    
                    <div className="flex items-center gap-2 text-gray-400 mb-6">
                        <MapPin className="w-4 h-4 text-ocean-500" />
                        <span className="text-sm font-medium truncate">
                            {property.district_name ? `${property.district_name}, ` : ''}{property.city_name || property.address}
                        </span>
                    </div>

                    {/* Metrics Divider */}
                    <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/5">
                        <div className="flex items-center gap-2">
                            <Bed className="w-4 h-4 text-gray-500" />
                            <span className="text-white font-bold">{property.bedrooms || '-'}</span>
                        </div>
                        <div className="flex items-center justify-center gap-2 border-x border-white/5">
                            <Bath className="w-4 h-4 text-gray-500" />
                            <span className="text-white font-bold">{property.bathrooms || '-'}</span>
                        </div>
                        <div className="flex items-center justify-end gap-2">
                            <Square className="w-4 h-4 text-gray-500" />
                            <span className="text-white font-bold">{property.area_m2 ? `${property.area_m2}m²` : '-'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
