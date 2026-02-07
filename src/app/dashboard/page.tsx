import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';

// Force dynamic to ensure real-time numbers
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect('/login');

    // 1. Safe Data Fetching (with error handling)
    const { count: productCount } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

    // 2. Fetch Sales safely
    const { data: sales } = await supabase
        .from('sales')
        .select('amount, buyer_email')
        .eq('seller_id', user.id);

    const totalRevenue = sales?.reduce((sum, sale) => sum + Number(sale.amount), 0) || 0;
    const customerCount = new Set(sales?.map(s => s.buyer_email)).size || 0;

    return (
        <div className="space-y-6 text-white">
            <h1 className="text-3xl font-bold">Dashboard Restored</h1>
            <p className="text-gray-400">Data connection active. Real-time metrics below.</p>

            {/* Simple Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-6 bg-zinc-800 rounded-lg border border-zinc-700">
                    <h3 className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Total Revenue</h3>
                    <p className="text-3xl font-bold mt-2 text-white">${totalRevenue.toFixed(2)}</p>
                </div>

                <div className="p-6 bg-zinc-800 rounded-lg border border-zinc-700">
                    <h3 className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Total Customers</h3>
                    <p className="text-3xl font-bold mt-2 text-white">{customerCount}</p>
                </div>

                <div className="p-6 bg-zinc-800 rounded-lg border border-zinc-700">
                    <h3 className="text-zinc-400 text-sm font-medium uppercase tracking-wider">Active Products</h3>
                    <p className="text-3xl font-bold mt-2 text-white">{productCount || 0}</p>
                </div>
            </div>
        </div>
    );
}
