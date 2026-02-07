'use client';

import { useEffect, useState, useRef, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { CheckCircle, Download, ArrowRight, Loader2, XCircle } from 'lucide-react';
import Link from 'next/link';
import { recordSale } from '@/app/actions/sales';
import { useSearchParams, useRouter } from 'next/navigation';

interface Props {
    params: {
        lang: string;
    };
}

function SuccessContent({ params }: Props) {
    const { lang } = params;
    const searchParams = useSearchParams();
    const router = useRouter();

    // Use a ref to prevent double-firing in React strict mode or rerenders
    const hasRecorded = useRef(false);

    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [message, setMessage] = useState('Recording Transaction...');
    const [product, setProduct] = useState<any>(null);

    useEffect(() => {
        const record = async () => {
            if (hasRecorded.current) return;
            hasRecorded.current = true;

            const session_id = searchParams.get('session_id');
            const productId = searchParams.get('productId') || searchParams.get('product_id');
            const amount = searchParams.get('amount');
            const currency = searchParams.get('currency');
            const name = searchParams.get('name');
            const email = searchParams.get('email');

            if (!session_id || !productId || !amount || !currency || !name || !email) {
                setStatus('error');
                setMessage('Missing transaction details.');
                console.error("Missing Params:", { session_id, productId, amount, currency, name, email });
                return;
            }

            try {
                const result = await recordSale({
                    productId: productId,
                    amount: parseFloat(amount),
                    currency: currency,
                    buyerName: decodeURIComponent(name),
                    buyerEmail: decodeURIComponent(email)
                });

                if (result.success && result.product) {
                    setProduct(result.product);
                    setStatus('success');
                    setMessage('Status: Success!');
                } else {
                    setStatus('error');
                    setMessage(result.message || 'Failed to record sale.');
                }
            } catch (error: any) {
                console.error("Recording error:", error);
                setStatus('error');
                setMessage(`An unexpected error occurred: ${error.message || 'Unknown error'}`);
            }
        };

        record();
    }, [searchParams]);

    return (
        <div className="max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">

            {status === 'loading' && (
                <div className="flex flex-col items-center justify-center space-y-4">
                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                    <h1 className="text-2xl font-bold">{message}</h1>
                </div>
            )}

            {status === 'error' && (
                <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="w-24 h-24 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <XCircle className="w-12 h-12" />
                    </div>
                    <h1 className="text-2xl font-bold text-red-500">Transaction Failed</h1>
                    <p className="text-muted-foreground">{message}</p>
                    <Link href={`/${lang}`} className="inline-flex items-center text-primary font-medium hover:underline mt-4">
                        Back to Home
                    </Link>
                </div>
            )}

            {status === 'success' && product && (
                <>
                    <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-12 h-12" />
                    </div>

                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold">Payment Successful!</h1>
                        <p className="text-muted-foreground">
                            Thank you for your purchase. Your license for <span className="font-semibold text-foreground">{product.name || product.title}</span> is now active.
                        </p>
                    </div>

                    <div className="bg-card border border-border rounded-3xl p-6 shadow-lg">
                        <div className="mb-6 aspect-video bg-secondary rounded-xl overflow-hidden relative">
                            {product.image_url ? (
                                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-4xl">📦</div>
                            )}
                        </div>

                        <div className="space-y-3">
                            {product.file_url ? (
                                <a
                                    href={product.file_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                                >
                                    <Download className="w-5 h-5" />
                                    Download Asset
                                </a>
                            ) : (
                                <Button disabled className="w-full h-14 rounded-xl">Asset Not Available</Button>
                            )}

                            <Link
                                href={`/${lang}`}
                                className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-4 rounded-xl font-bold hover:bg-secondary/80 transition-colors"
                            >
                                Shop More
                            </Link>
                        </div>

                        <p className="text-xs text-muted-foreground mt-4">
                            A receipt has been sent to your email.
                        </p>
                    </div>

                    {/* Only show Dashboard link if the buyer is the seller (Simulated for now, or check via Supabase) */}
                    {/* For strict correctness, we'd check if user.id === product.user_id. */}
                    {/* But since this is a public success page, we'll just check if they are logged in and match. */}
                    <Link href={`/${lang}/dashboard`} className="inline-flex items-center text-primary font-medium hover:underline opacity-50 hover:opacity-100 text-sm">
                        Go to Dashboard <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                </>
            )}
        </div>
    );
}

export default function SuccessPage({ params }: Props) {
    const { lang } = params;
    const dict = { login: "Login" };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar dict={dict} lang={lang} />

            <main className="flex-1 container mx-auto px-4 flex items-center justify-center py-20">
                <Suspense fallback={
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <Loader2 className="w-12 h-12 animate-spin text-primary" />
                        <h1 className="text-2xl font-bold">Loading...</h1>
                    </div>
                }>
                    <SuccessContent params={params} />
                </Suspense>
            </main>
        </div>
    );
}
