import { createClient } from '@/utils/supabase/server';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { calculateLocalPrice } from '@/lib/pricing';
import { CheckCircle, Zap } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { dictionary, Locale } from '@/lib/dictionary';

interface Props {
    params: {
        lang: string;
        id: string;
    }
}

// Generate metadata if needed, but for now simple page
export default async function ProductPage({ params }: Props) {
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

    // Determine price fields (handle both 'price' and legacy 'priceUSD')
    const basePrice = product.price || product.priceUSD || 0;
    const localPricing = calculateLocalPrice(basePrice, lang);

    // ...

    // Dictionary
    const t = dictionary[lang as Locale] || dictionary.en;

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar dict={{ login: "Login" }} lang={lang} />

            <main className="flex-1 container mx-auto px-4 py-12 md:py-24 max-w-6xl">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                    {/* Left: Component/Image Placeholder */}
                    <div className="w-full md:w-1/2 bg-secondary/30 rounded-3xl aspect-square flex items-center justify-center p-0 border border-border overflow-hidden relative">
                        {product.image_url ? (
                            <img src={product.image_url} alt={product.name || product.title} className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-center space-y-4 p-12">
                                <div className="text-8xl">📦</div>
                                <p className="text-muted-foreground font-medium">{t.preview}</p>
                            </div>
                        )}
                    </div>

                    {/* Right: Details */}
                    <div className="w-full md:w-1/2 space-y-8 animate-in fade-in slide-in-from-right-8 duration-500 pb-24 md:pb-0">
                        <div>
                            {localPricing.discountApplied && (
                                <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 dark:text-green-400 px-3 py-1 rounded-full text-sm font-medium mb-4 border border-green-500/20">
                                    <Zap className="w-4 h-4 fill-current" />
                                    <span>{t.active}</span>
                                </div>
                            )}
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-tight">
                                {product.name || product.title}
                            </h1>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <span className="bg-secondary px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider">
                                    {product.category || 'Digital'}
                                </span>
                                <span>•</span>
                                <span>{t.access}</span>
                            </div>
                        </div>

                        <div className="border-t border-b border-border py-8 space-y-6">
                            <p className="text-base text-muted-foreground leading-relaxed">
                                {product.description}
                            </p>

                            <div className="flex flex-col gap-1">
                                <div className="flex items-baseline gap-3">
                                    <span className="text-5xl font-bold">
                                        {localPricing.currencySymbol}{localPricing.price.toLocaleString()}
                                    </span>
                                    {localPricing.currency !== 'USD' && (
                                        <span className="text-xl text-muted-foreground line-through decoration-2 decoration-destructive/50">
                                            ${localPricing.originalPrice}
                                        </span>
                                    )}
                                </div>
                                {localPricing.discountApplied && (
                                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                                        {t.save} {localPricing.discountPercentage}%!
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Sticky Button Mobile / Standard Desktop */}
                        <div className="fixed bottom-0 left-0 w-full p-4 bg-background border-t border-border z-50 md:relative md:p-0 md:bg-transparent md:border-0 md:z-auto">
                            <div className="max-w-6xl mx-auto md:w-full">
                                <Link href={`/${lang}/checkout/${id}`} className="block w-full">
                                    <Button size="lg" className="w-full text-lg h-14 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]">
                                        {t.buy}
                                    </Button>
                                </Link>
                                <p className="text-xs text-center text-muted-foreground mt-2 md:block hidden">
                                    {t.secure}
                                </p>
                            </div>
                        </div>
                        {/* Mobile Secure Text */}
                        <p className="md:hidden text-xs text-center text-muted-foreground -mt-4">
                            {t.secure}
                        </p>

                        {/* Features List (Mock) */}
                        <div className="bg-card border border-border rounded-2xl p-6 space-y-3">
                            <h3 className="font-bold mb-2">{t.includes}:</h3>
                            {[
                                t.source,
                                "Commercial license", // Could translate these too if added to dictionary
                                "Free updates",
                                "Priority support"
                            ].map((feature, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm">
                                    <CheckCircle className="w-4 h-4 text-primary" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
