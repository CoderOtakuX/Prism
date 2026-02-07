'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, CreditCard, Lock, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function CheckoutForm({ price, productId, lang, currency = 'USD' }: { price: number; productId: string; lang: string; currency?: string }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    // Form State
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleAutofill = () => {
        setCardNumber('4242 4242 4242 4242');
        setExpiry('12/30');
        setCvc('123');
        setName('Demo User');
        setEmail('demo@example.com');
        toast.info("Test details autofilled!");
    };

    const handlePayment = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!productId) {
            toast.error("Product ID missing. Cannot process.");
            return;
        }

        setLoading(true);
        console.log("Processing payment for:", productId);

        try {
            // Simulate payment processing
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Redirect to success page with key data
            const successUrl = `/${lang}/success?session_id=mock_${Date.now()}&productId=${productId}&amount=${price}&currency=${currency}&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`;

            console.log("Redirecting to:", successUrl);
            router.push(successUrl);
        } catch (error) {
            console.error("Payment failed:", error);
            toast.error("Payment failed. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="bg-card border border-border rounded-3xl p-8 shadow-xl relative">

            {/* Autofill Button (Absolute or Header) */}
            <div className="absolute top-4 right-4">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleAutofill}
                    className="text-xs text-muted-foreground hover:text-primary"
                >
                    <Zap className="w-3 h-3 mr-1" />
                    Auto-Fill Test Data
                </Button>
            </div>

            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <CreditCard className="w-6 h-6 text-primary" />
                    Pay with Card
                </h2>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 px-4 py-3 rounded-xl text-sm font-medium mb-8 flex items-start gap-3">
                <div className="mt-0.5">⚠️</div>
                <p>Test Mode: Use card <span className="font-mono bg-yellow-500/10 px-1 rounded">4242-4242-4242-4242</span> to pay safely.</p>
            </div>

            <form onSubmit={handlePayment} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Card Number</label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="4242 4242 4242 4242"
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-lg font-mono placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                        />
                        <Lock className="w-4 h-4 text-muted-foreground absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Expiry</label>
                        <input
                            type="text"
                            placeholder="MM / YY"
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-lg font-mono placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">CVC</label>
                        <input
                            type="text"
                            placeholder="123"
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-lg font-mono placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                            value={cvc}
                            onChange={(e) => setCvc(e.target.value)}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Email (for receipt)</label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Name on Card</label>
                    <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-lg placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <Button
                    type="submit"
                    className="w-full h-14 text-lg font-bold rounded-xl shadow-lg mt-4"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        `Pay ${new Intl.NumberFormat('en-US', { style: 'currency', currency: currency }).format(price)}`
                    )}
                </Button>

                <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
                    <Lock className="w-3 h-3" />
                    Payments are secure and encrypted.
                </p>
            </form>
        </div>
    );
}
