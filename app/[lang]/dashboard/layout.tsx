import Sidebar from '@/components/Sidebar';
import MobileNav from '@/components/MobileNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
            {/* Sidebar: Hidden on mobile to prevent crashes, visible on Desktop */}
            <div className="hidden md:flex flex-col w-64 border-r border-gray-800">
                <Sidebar />
            </div>

            {/* Mobile Nav: Visible on mobile */}
            <MobileNav />

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8 relative mb-16 md:mb-0">
                {children}
            </main>
        </div>
    );
}
