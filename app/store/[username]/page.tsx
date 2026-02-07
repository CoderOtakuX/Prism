import { createClient } from '@/utils/supabase/server';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { User, Package } from 'lucide-react';
import type { Product } from '@/lib/products';

// Define strict params type
interface Props {
    params: {
        username: string;
    }
}

export default async function PublicProfilePage({ params }: Props) {
    const supabase = await createClient();

    // 1. Fetch Profile
    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', params.username)
        .single();

    if (!profile) {
        notFound();
    }

    // 2. Fetch Products
    const { data: products } = await supabase
        .from('products')
        .select('*')
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false });

    // Mock Dictionary for Navbar
    // Since we are outside [lang], we default to English or minimal dict
    const dict = { login: "Login" };

    return (
        <div className="min-h-screen bg-background">
            <Navbar dict={dict} lang="en" />

            <main className="container mx-auto px-4 pt-24 pb-12 max-w-2xl">
                {/* Profile Header */}
                <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-primary/20">
                        {profile.avatar_url ? (
                            <img src={profile.avatar_url} alt={profile.username} className="w-full h-full rounded-full object-cover" />
                        ) : (
                            <span className="text-3xl font-bold text-primary">{profile.username.charAt(0).toUpperCase()}</span>
                        )}
                    </div>
                    <h1 className="text-3xl font-bold mb-2">@{profile.username}</h1>
                    {profile.full_name && <h2 className="text-xl text-muted-foreground mb-4">{profile.full_name}</h2>}
                    <p className="text-muted-foreground whitespace-pre-wrap">{profile.bio || "Digital Creator"}</p>
                </div>

                {/* Products Grid */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold border-b border-border pb-2">Products</h3>

                    {!products || products.length === 0 ? (
                        <div className="text-center py-12 text-muted-foreground bg-card rounded-2xl border border-dashed border-border">
                            <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p>No products yet.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6">
                            {products.map((product: Product) => (
                                <div key={product.id} className="bg-card border border-border rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="w-full sm:w-32 h-32 bg-secondary rounded-xl flex-shrink-0 flex items-center justify-center text-4xl">
                                        📦
                                    </div>
                                    <div className="flex-1 text-center sm:text-left w-full">
                                        <h3 className="font-bold text-lg mb-1">{product.name || product.title}</h3>
                                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>
                                        <div className="flex items-center justify-between sm:justify-start gap-4">
                                            <span className="font-bold text-xl">${Number(product.price || product.priceUSD || 0).toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <button className="w-full sm:w-auto bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
                                        Buy Now
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
