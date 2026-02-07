'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingBag, BarChart3, CreditCard } from 'lucide-react';

export default function MobileNav() {
    const pathname = usePathname();

    const links = [
        { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
        { href: '/dashboard/products', label: 'Products', icon: ShoppingBag },
        { href: '/dashboard/analytics', label: 'Stats', icon: BarChart3 },
        { href: '/dashboard/payouts', label: 'Payouts', icon: CreditCard },
    ];

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-zinc-900 border-t border-zinc-800 flex items-center justify-around z-50">
            {links.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-white' : 'text-zinc-500'
                            }`}
                    >
                        <Icon className="w-5 h-5" />
                        <span className="text-[10px] font-medium">{link.label}</span>
                    </Link>
                );
            })}
        </div>
    );
}
