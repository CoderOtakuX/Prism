'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Package, BarChart3, Wallet, Settings, LogOut } from 'lucide-react';

const sidebarItems = [
    { icon: LayoutGrid, label: 'Overview', href: '/dashboard' },
    { icon: Package, label: 'Products', href: '/dashboard/products' },
    { icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
    { icon: Wallet, label: 'Payouts', href: '/dashboard/payouts' },
    { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        // Only show on desktop (hidden on mobile to fix your earlier crash)
        <div className="hidden md:flex flex-col w-64 h-screen bg-[#0a0a0a] border-r border-gray-800 justify-between p-6">
            <div>
                {/* Logo */}
                <div className="flex items-center gap-2 mb-10">
                    <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg opacity-80" />
                    <span className="text-xl font-bold text-white tracking-tight">Prism.</span>
                </div>

                {/* Menu */}
                <nav className="space-y-2">
                    {sidebarItems.map((item) => {
                        // Logic: If we are on dashboard, highlight Analytics (like your screenshot)
                        const isActive = pathname === item.href || (item.href === '/dashboard/analytics' && pathname === '/dashboard');

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                    ? 'bg-[#ff3333] text-white shadow-lg shadow-red-900/20'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Logout */}
            <button className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
            </button>
        </div>
    );
}
