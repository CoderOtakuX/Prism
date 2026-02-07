import { ShoppingBag, DollarSign } from 'lucide-react';

interface Sale {
    id: string;
    buyer_name: string;
    buyer_email: string;
    amount: number;
    currency: string;
    created_at: string;
    product: {
        name: string;
    };
}

export default function RecentSales({ sales }: { sales: Sale[] }) {
    if (!sales || sales.length === 0) {
        return (
            <div className="space-y-3 flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
                <ShoppingBag className="w-8 h-8 mb-2 opacity-50" />
                <p>No sales yet.</p>
                <p className="text-sm">Create your first product to get started.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Recent Sales</h2>
            </div>

            <div className="space-y-4">
                {sales.map((sale) => (
                    <div key={sale.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                                {sale.buyer_name?.charAt(0) || '?'}
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium leading-none">
                                    <span className="font-bold">{sale.buyer_name}</span> bought <span className="text-primary">{sale.product?.name || 'Product'}</span>
                                </p>
                                <p className="text-xs text-muted-foreground">{sale.buyer_email}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold">
                                {sale.currency === 'INR' ? '₹' : sale.currency === 'EUR' ? '€' : sale.currency === 'JPY' ? '¥' : '$'}
                                {sale.amount?.toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground" suppressHydrationWarning>
                                {new Date(sale.created_at).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
