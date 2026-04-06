import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Building, DollarSign, Compass, FilterX } from 'lucide-react';
import useCurrencyStore from '../store/currencyStore';
import PropertyCard from '../components/PropertyCard';

export default function Properties() {
    const { currency } = useCurrencyStore();
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [metadata, setMetadata] = useState({ cities: [], districts: [], types: [] });

    // Filter States
    const [keyword, setKeyword] = useState('');
    const [filters, setFilters] = useState({
        city_id: '',
        district_id: '',
        type_id: '',
        minPrice: '',
        maxPrice: '',
        direction: '',
        bedrooms: '',
        bathrooms: ''
    });

    const [activeDistricts, setActiveDistricts] = useState([]);

    // Fetch Metadata (Cities, Districts, Types)
    useEffect(() => {
        axios.get('http://localhost:5000/api/properties/metadata').then(res => {
            setMetadata(res.data);
        }).catch(err => console.error("Metadata fetch error:", err));
    }, []);

    // Cascade Districts when City changes
    useEffect(() => {
        if (filters.city_id) {
            setActiveDistricts(metadata.districts.filter(d => d.city_id === parseInt(filters.city_id)));
            // Reset district when city changes if district doesn't belong
            setFilters(prev => ({ ...prev, district_id: '' }));
        } else {
            setActiveDistricts([]);
        }
    }, [filters.city_id, metadata.districts]);

    // Fetch Properties
    const fetchProperties = async () => {
        setLoading(true);
        try {
            // Build Query Params string
            const params = new URLSearchParams();
            if (keyword) params.append('keyword', keyword);
            if (currency) params.append('currency', currency);
            
            Object.entries(filters).forEach(([key, val]) => {
                if (val) params.append(key, val);
            });

            const res = await axios.get(`http://localhost:5000/api/properties/search?${params.toString()}`);
            setProperties(res.data);
        } catch (error) {
            console.error("Search Error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Initial Load & re-trigger on currency change for accurate translation bounds
    useEffect(() => {
        fetchProperties();
    // eslint-disable-next-line
    }, [currency]);

    const handleClear = () => {
        setKeyword('');
        setFilters({ city_id: '', district_id: '', type_id: '', minPrice: '', maxPrice: '', direction: '', bedrooms: '', bathrooms: '' });
    };

    return (
        <div className="min-h-screen bg-black pt-28 pb-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-8">
                
                {/* Advanced Search Sidebar */}
                <div className="w-full md:w-80 flex-shrink-0 animate-in fade-in slide-in-from-left-4 duration-700">
                    <div className="bg-[#051124] border border-white/10 rounded-3xl p-6 sticky top-28 shadow-2xl relative overflow-hidden">
                        {/* Glow */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-ocean-500/10 blur-[80px]"></div>
                        
                        <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <FilterX className="w-5 h-5 text-ocean-400" />
                                Filters
                            </h2>
                            <button onClick={handleClear} className="text-xs text-gray-500 hover:text-ocean-400 uppercase tracking-widest font-bold transition-colors">Clear</button>
                        </div>

                        <div className="space-y-5">
                            {/* FullText Search */}
                            <div>
                                <label className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block">Keyword Search</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                        <Search className="w-4 h-4 text-gray-500" />
                                    </div>
                                    <input 
                                        type="text" 
                                        value={keyword}
                                        onChange={e => setKeyword(e.target.value)}
                                        placeholder="Penthouse, pool..." 
                                        className="w-full bg-black/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm focus:ring-2 focus:ring-ocean-500 outline-none placeholder:text-gray-600 transition-colors hover:border-white/20"
                                    />
                                </div>
                            </div>

                            {/* Cascading Location */}
                            <div>
                                <label className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block flex items-center gap-1"><MapPin className="w-3 h-3 text-ocean-500"/> City / Region</label>
                                <select 
                                    value={filters.city_id} 
                                    onChange={e => setFilters({...filters, city_id: e.target.value})}
                                    className="w-full bg-black/50 border border-white/10 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-ocean-500 cursor-pointer shadow-inner appearance-none mb-3"
                                >
                                    <option value="">All Cities</option>
                                    {metadata.cities.map(c => <option key={c.city_id} value={c.city_id}>{c.name}</option>)}
                                </select>

                                <label className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-500"/> District / Zone</label>
                                <select 
                                    value={filters.district_id} 
                                    onChange={e => setFilters({...filters, district_id: e.target.value})}
                                    disabled={!filters.city_id}
                                    className="w-full bg-black/50 border border-white/10 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-ocean-500 cursor-pointer shadow-inner disabled:opacity-50 appearance-none"
                                >
                                    <option value="">All Districts</option>
                                    {activeDistricts.map(d => <option key={d.district_id} value={d.district_id}>{d.name}</option>)}
                                </select>
                            </div>

                            {/* Property Type */}
                            <div>
                                <label className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block flex items-center gap-1"><Building className="w-3 h-3 text-ocean-500"/> Asset Class</label>
                                <select 
                                    value={filters.type_id} 
                                    onChange={e => setFilters({...filters, type_id: e.target.value})}
                                    className="w-full bg-black/50 border border-white/10 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-ocean-500 cursor-pointer shadow-inner appearance-none"
                                >
                                    <option value="">All Types</option>
                                    {metadata.types.map(t => <option key={t.type_id} value={t.type_id}>{t.name}</option>)}
                                </select>
                            </div>

                            {/* Multi-Currency Price Scaler */}
                            <div>
                                <label className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block flex items-center gap-1"><DollarSign className="w-3 h-3 text-ocean-500"/> Target Range ({currency})</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="number" placeholder="Min" 
                                        value={filters.minPrice}
                                        onChange={e => setFilters({...filters, minPrice: e.target.value})}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:ring-2 focus:ring-ocean-500 outline-none placeholder:text-gray-600 shadow-inner"
                                    />
                                    <input 
                                        type="number" placeholder="Max" 
                                        value={filters.maxPrice}
                                        onChange={e => setFilters({...filters, maxPrice: e.target.value})}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white text-sm focus:ring-2 focus:ring-ocean-500 outline-none placeholder:text-gray-600 shadow-inner"
                                    />
                                </div>
                                <p className="text-[10px] text-ocean-500/70 mt-2 font-mono uppercase">Values automatically scale during DB execution</p>
                            </div>

                            {/* Geographic Direction */}
                            <div>
                                <label className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block flex items-center gap-1"><Compass className="w-3 h-3 text-ocean-500"/> Feng-Shui Direction</label>
                                <select 
                                    value={filters.direction} 
                                    onChange={e => setFilters({...filters, direction: e.target.value})}
                                    className="w-full bg-black/50 border border-white/10 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-ocean-500 cursor-pointer shadow-inner appearance-none"
                                >
                                    <option value="">Any Direction</option>
                                    <option value="north">North</option>
                                    <option value="south">South</option>
                                    <option value="east">East</option>
                                    <option value="west">West</option>
                                    <option value="northeast">North-East</option>
                                    <option value="northwest">North-West</option>
                                    <option value="southeast">South-East</option>
                                    <option value="southwest">South-West</option>
                                </select>
                            </div>

                            <button 
                                onClick={fetchProperties}
                                className="w-full mt-6 bg-gradient-to-r from-ocean-600 to-ocean-500 hover:from-ocean-500 hover:to-ocean-400 text-white font-bold uppercase tracking-widest py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(73,136,196,0.3)] hover:scale-[1.02]"
                            >
                                Execute Search
                            </button>
                        </div>
                    </div>
                </div>

                {/* Grid Results */}
                <div className="flex-1">
                    <div className="flex items-end justify-between mb-8 border-b border-white/10 pb-6">
                        <div>
                            <h1 className="text-4xl font-bold text-white mb-2">The Collection</h1>
                            <p className="text-gray-400 text-lg">Curated global assets, converted locally.</p>
                        </div>
                        <div className="text-ocean-400 font-bold bg-ocean-500/10 px-4 py-2 rounded-xl border border-ocean-500/20">
                            {properties.length} Results
                        </div>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-8">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="bg-[#051124] border border-white/5 rounded-3xl h-96 animate-pulse p-6 flex flex-col justify-end">
                                    <div className="h-6 bg-white/10 rounded w-1/3 mb-4"></div>
                                    <div className="h-8 bg-white/10 rounded w-3/4 mb-2"></div>
                                    <div className="h-4 bg-white/10 rounded w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    ) : properties.length > 0 ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-8 animate-in slide-in-from-bottom-8 duration-700 fade-in">
                            {properties.map(prop => (
                                <PropertyCard key={prop.property_id} property={prop} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-32 bg-[#051124] border border-white/10 rounded-3xl">
                            <Search className="w-16 h-16 text-ocean-900 mx-auto mb-6" />
                            <h3 className="text-2xl font-bold text-white mb-2">No Match Found</h3>
                            <p className="text-gray-500">Your specific criteria yielded zero assets. Broaden your search metrics.</p>
                            <button onClick={handleClear} className="mt-8 text-ocean-400 font-bold uppercase tracking-widest hover:text-white transition-colors">Reset Architecture Filters</button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
