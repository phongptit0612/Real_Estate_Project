import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building, PlusCircle, Settings, LogOut, MessageSquare } from 'lucide-react';
import useUserStore from '../store/userStore';

export default function DashboardLayout() {
    const { logout, user } = useUserStore();
    const location = useLocation();

    const menu = [
        { path: '/dashboard/properties', icon: Building, label: 'My Properties' },
        { path: '/dashboard/create', icon: PlusCircle, label: 'Create Listing' },
        { path: '/dashboard/inbox', icon: MessageSquare, label: 'Inbox' },
        { path: '/dashboard/settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="min-h-screen bg-black flex">
            {/* Sidebar */}
            <aside className="w-64 bg-[#051124] border-r border-white/10 flex-col hidden md:flex">
                <div className="p-6">
                    <Link to="/" className="text-2xl font-bold text-white tracking-tight flex items-center gap-2 group">
                        <div className="group-hover:scale-110 transition-transform">
                            <img src="/logo.png" alt="LuxEstates" className="w-8 h-8 object-contain" />
                        </div>
                        LuxEstates
                    </Link>
                </div>

                <div className="px-4 py-6 flex-1 space-y-2">
                    {menu.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname.includes(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive ? 'bg-ocean-500/20 text-ocean-400 border border-ocean-500/30' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'}`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="w-10 h-10 rounded-full bg-ocean-800 flex items-center justify-center text-white font-bold uppercase border border-ocean-500 shadow-md">
                            {user?.name?.[0] || 'U'}
                        </div>
                        <div>
                            <div className="text-sm font-medium text-white">{user?.name}</div>
                            <div className="text-xs text-gray-400 capitalize">{user?.role}</div>
                        </div>
                    </div>
                    <button onClick={logout} className="flex items-center gap-3 px-4 py-2 w-full text-left text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gradient-to-br from-[#020813] to-black">
                <div className="p-8 max-w-6xl mx-auto mt-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
