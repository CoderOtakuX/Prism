import { createClient } from '@/utils/supabase/server';
import { notFound } from 'next/navigation';
import { calculateLocalPrice } from '@/lib/pricing';
import Navbar from '@/components/Navbar';
import CheckoutForm from '@/components/CheckoutForm';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface Props {
    params: {
        lang: string;
        id: string;
    },
    searchParams?: { [key: string]: string | string[] | undefined };
}

export default async function CheckoutPage({ params, searchParams }: Props) {
    const supabase = await createClient();
    const { id, lang } = params;

    const { data: product } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

    if (!product) {
        notFound();
    }

    const basePrice = product.price || product.priceUSD || 0;
    const localPricing = calculateLocalPrice(basePrice, lang);

    // Override with Search Params if provided (Fix 1)
    const priceParam = searchParams?.price;
    const priceStr = Array.isArray(priceParam) ? priceParam[0] : priceParam;
    const overridePrice = priceStr ? parseFloat(priceStr) : localPricing.price;

    const currencyParam = searchParams?.currency;
    const currencyStr = Array.isArray(currencyParam) ? currencyParam[0] : currencyParam;
    const overrideCurrency = currencyStr ? currencyStr : localPricing.currency;

    const displaySymbol = overrideCurrency === 'INR' ? '₹' : overrideCurrency === 'EUR' ? '€' : overrideCurrency === 'JPY' ? '¥' : '$';

    const dict = { login: "Login" };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar dict={dict} lang={lang} />

            <main className="flex-1 container mx-auto px-4 py-12 max-w-5xl">
                <Link href={`/${lang}/p/${id}`} className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Product
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left: Product Summary */}
                    <div className="space-y-6">
                        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold mb-4">Order Summary</h3>

                            <div className="flex gap-4 mb-6">
                                <div className="w-24 h-24 bg-secondary rounded-xl overflow-hidden flex-shrink-0">
                                    {product.image_url ? (
                                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-2xl">📦</div>
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-bold line-clamp-1">{product.name || product.title}</h4>
                                    <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                                </div>
                            </div>

                            <div className="border-t border-border pt-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>{displaySymbol}{overridePrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Taxes</span>
                                    <span>{displaySymbol}0.00</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg pt-2 border-t border-border mt-2">
                                    <span>Total</span>
                                    <span>{displaySymbol}{overridePrice.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-sm text-muted-foreground bg-secondary/50 p-4 rounded-xl">
                            <ShieldCheck className="w-5 h-5 text-primary" />
                            <p>You are purchasing a secure license directly from the creator.</p>
                        </div>
                    </div>

                    {/* Right: Payment Form */}
                    <div>
                        <CheckoutForm
                            price={overridePrice}
                            productId={product.id}
                            lang={lang}
                            currency={overrideCurrency}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}
