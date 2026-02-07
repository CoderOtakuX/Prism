import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { DollarSign, ShoppingBag, Users, Package, ExternalLink } from 'lucide-react';

// This ensures your numbers ($11.00) stay real
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect('/login');

    // Fetch the Real Data
    const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true }).eq('user_id', user.id);
    const { data: sales } = await supabase.from('sales').select('*').eq('seller_id', user.id);

    const totalRevenue = sales?.reduce((acc, sale) => acc + Number(sale.amount), 0) || 0;
    const totalSales = sales?.length || 0;
    const customers = new Set(sales?.map(s => s.buyer_email)).size;

    return (
        <div className="min-h-screen bg-black text-white p-10">
            {/* Header */}
            <div className="flex justify-between items-start mb-10">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Creator Dashboard</h1>
                    <p className="text-gray-400">Welcome, {user.email}! Here's your performance overview.</p>
                </div>
                <a
                    href="/"
                    className="flex items-center gap-2 px-4 py-2 border border-gray-800 rounded-lg text-sm hover:bg-gray-900 transition-colors"
                >
                    View Public Store <ExternalLink size={14} />
                </a>
            </div>

            {/* The 4 Cards (Exact Colors from Screenshot) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                {/* Revenue - Red */}
                <div className="bg-[#0a0a0a] border border-gray-800 p-6 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                        <DollarSign className="w-5 h-5 text-red-500" />
                    </div>
                    <div className="text-3xl font-bold mb-1">${totalRevenue.toFixed(2)}</div>
                    <div className="text-sm text-gray-500">Total Revenue</div>
                </div>

                {/* Sales - Green */}
                <div className="bg-[#0a0a0a] border border-gray-800 p-6 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                        <ShoppingBag className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="text-3xl font-bold mb-1">{totalSales}</div>
                    <div className="text-sm text-gray-500">Total Sales</div>
                </div>

                {/* Customers - Gray/Blue */}
                <div className="bg-[#0a0a0a] border border-gray-800 p-6 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                        <Users className="w-5 h-5 text-blue-500" />
                    </div>
                    <div className="text-3xl font-bold mb-1">{customers}</div>
                    <div className="text-sm text-gray-500">Customers</div>
                </div>

                {/* Active Products - Orange */}
                <div className="bg-[#0a0a0a] border border-gray-800 p-6 rounded-2xl">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center mb-4">
                        <Package className="w-5 h-5 text-orange-500" />
                    </div>
                    <div className="text-3xl font-bold mb-1">{productCount || 0}</div>
                    <div className="text-sm text-gray-500">Active Products</div>
                </div>
            </div>

            {/* Bottom Section: Graph & Recent Sales */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Graph Placeholder */}
                <div className="lg:col-span-2 bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 h-[400px]">
                    <h3 className="text-lg font-bold mb-6">Revenue Overview</h3>
                    <div className="h-full flex items-center justify-center text-gray-500 border border-dashed border-gray-800 rounded-xl">
                        No revenue data available yet.
                    </div>
                </div>

                {/* Recent Sales List */}
                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 h-[400px] overflow-y-auto">
                    <h3 className="text-lg font-bold mb-6">Recent Sales</h3>
                    <div className="space-y-4">
                        {sales && sales.length > 0 ? sales.map((sale) => (
                            <div key={sale.id} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center font-bold">
                                        {sale.buyer_email ? sale.buyer_email[0].toUpperCase() : 'U'}
                                    </div>
                                    <div>
                                        <div className="font-medium text-sm text-white">
                                            {sale.buyer_email || 'Demo User'}
                                        </div>
                                        <div className="text-xs text-gray-500">Bought Product</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-white">${sale.amount}</div>
                                </div>
                            </div>
                        )) : (
                            <div className="text-gray-500 text-center mt-10">No sales yet</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
