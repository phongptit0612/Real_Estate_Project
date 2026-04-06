import React, { useState, useEffect } from 'react';
import { Home as HomeIcon, Search, Heart, User, MapPin, Building, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import useCurrencyStore from '../store/currencyStore';
import useUserStore from '../store/userStore';

export default function Home() {
  const { preferredCurrency, setCurrency, formatPrice } = useCurrencyStore();
  const { isAuthenticated, user, logout } = useUserStore();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-ocean-500 selection:text-white">
      {/* Navbar - Glassmorphism */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="group-hover:scale-110 transition-transform">
              <img src="/logo.png" alt="LuxEstates" className="w-10 h-10 object-contain" />
            </div>
            <span className="text-xl font-bold tracking-tight">LuxEstates</span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link to="/properties" className="hover:text-ocean-400 transition-colors">Properties</Link>
            <Link to="/agencies" className="hover:text-ocean-400 transition-colors">Agencies</Link>
            <a href="#" className="hover:text-ocean-400 transition-colors">About Us</a>
            <div className="relative">
              <select
                className="appearance-none bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg pl-4 pr-8 py-1.5 focus:outline-none focus:ring-2 focus:ring-ocean-500 transition-all cursor-pointer font-medium hover:bg-white/20"
                value={preferredCurrency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="USD" className="text-black">USD ($)</option>
                <option value="VND" className="text-black">VND (đ)</option>
                <option value="EUR" className="text-black">EUR (€)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:block">
              <Heart className="w-5 h-5" />
            </button>
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard/properties" className="text-sm font-bold text-ocean-200 shadow-[0_0_15px_rgba(189,232,245,0.2)] hover:shadow-[0_0_20px_rgba(189,232,245,0.4)] hover:text-white transition-all bg-ocean-500/20 px-4 py-2 rounded-full border border-ocean-500/30">
                  Dashboard
                </Link>
                <span className="font-medium text-sm text-gray-300">Hi, {user?.name?.split(' ')[0]}</span>
                <button onClick={logout} className="flex items-center gap-2 bg-ocean-500/10 text-ocean-400 hover:bg-ocean-500 hover:text-white px-4 py-2 rounded-full font-medium transition-all border border-ocean-500/20">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full font-medium transition-all border border-white/10 hover:border-white/30 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2675&auto=format&fit=crop"
            alt="Luxury Villa"
            className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-black/30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <span className="inline-block py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-ocean-200 text-sm font-medium mb-6 uppercase tracking-wider backdrop-blur-md shadow-lg">
            Discover Your Dream Home
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl">
            Find the Perfect Place to <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-400 to-ocean-500">Call Your Own</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
            Explore our curated selection of premium real estate properties across the globe. Seamlessly switch currencies below to fit your needs.
          </p>

          {/* Search Bar - Glassmorphism */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 md:p-3 rounded-full flex flex-col md:flex-row items-center gap-2 max-w-3xl mx-auto transition-all hover:bg-white/15 hover:border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.5)] group">
            <div className="flex-1 flex items-center gap-3 px-4 w-full md:w-auto h-12 md:border-r border-white/10 transition-colors group-hover:border-white/20">
              <MapPin className="w-5 h-5 text-ocean-400" />
              <input
                type="text"
                placeholder="City, Neighborhood, or Address"
                className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-400 font-light"
              />
            </div>
            <div className="flex-1 flex items-center gap-3 px-4 w-full md:w-auto h-12">
              <Building className="w-5 h-5 text-ocean-400" />
              <select className="bg-transparent border-none outline-none text-white w-full cursor-pointer appearance-none font-light">
                <option value="" className="text-black">Property Type</option>
                <option value="villa" className="text-black">Villa</option>
                <option value="apartment" className="text-black">Luxury Apartment</option>
                <option value="penthouse" className="text-black">Penthouse</option>
              </select>
            </div>
            <button className="w-full md:w-auto bg-gradient-to-r from-ocean-500 to-ocean-800 hover:from-ocean-400 hover:to-ocean-500 text-white px-8 h-12 rounded-full font-medium flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-ocean-500/30">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Featured Properties Demo Section */}
      <div className="bg-[#0a0a0a] py-24 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-ocean-500/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="font-light text-gray-400">Listings</span></h2>
              <p className="text-gray-400 max-w-xl font-light">Curated estates selected for their exceptional quality, design, and location.</p>
            </div>
            <Link to="/properties" className="flex items-center gap-2 text-ocean-400 hover:text-ocean-200 font-medium transition-colors mt-4 md:mt-0 group">
              View all listings
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: 1, title: 'Modern Hillside Villa', address: 'Beverly Hills, CA', price: 5400000, beds: 5, baths: 6, area: 450, img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop' },
              { id: 2, title: 'Sky View Penthouse', address: 'Manhattan, NY', price: 8250000, beds: 4, baths: 4, area: 320, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop' },
              { id: 3, title: 'Oceanfront Estate', address: 'Miami Beach, FL', price: 12500000, beds: 7, baths: 8, area: 850, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop' },
            ].map((prop) => (
              <div key={prop.id} className="bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-white/15 transition-all duration-300 hover:-translate-y-2 group hover:shadow-[0_20px_40px_rgba(255,56,92,0.1)]">
                <div className="relative h-64 overflow-hidden">
                  <img src={prop.img} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10 uppercase tracking-widest text-emerald-400">
                    For Sale
                  </div>
                  <button className="absolute bottom-4 right-4 p-2.5 bg-black/40 backdrop-blur-md rounded-full border border-white/20 hover:bg-ocean-500 hover:border-ocean-500 transition-all text-white hover:shadow-[0_0_15px_rgba(255,56,92,0.5)]">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-ocean-400 transition-colors">{prop.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex items-center gap-1 font-light">
                    <MapPin className="w-3.5 h-3.5 text-ocean-500" />
                    {prop.address}
                  </p>
                  <div className="flex justify-between items-end border-t border-white/5 pt-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Asking Price</p>
                      <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-ocean-400 to-ocean-400">
                        {formatPrice(prop.price)}
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-400 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                      <span title="Bedrooms" className="flex items-center gap-1 font-medium"><span className="text-white">{prop.beds}</span> bd</span>
                      <span title="Bathrooms" className="flex items-center gap-1 font-medium"><span className="text-white">{prop.baths}</span> ba</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
