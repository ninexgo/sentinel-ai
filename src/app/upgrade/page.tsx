'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Check, Loader2, AlertCircle } from 'lucide-react';
import { isAuthenticated, setAuth } from '@/lib/auth';
import { apiPost, type CreateOrderResponse, type VerifyPaymentResponse } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Razorpay types (no official @types package)
declare global {
    interface Window {
        Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
    }
}
interface RazorpayOptions {
    key: string;
    amount: number;
    currency: string;
    order_id: string;
    name: string;
    description: string;
    theme: { color: string };
    handler: (response: RazorpayResponse) => void;
    modal: { ondismiss: () => void };
}
interface RazorpayResponse {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
}
interface RazorpayInstance {
    open(): void;
}

const PLAN_DETAILS = {
    pro: {
        name: 'Pro',
        monthlyPrice: 10,
        annualPrice: 8,
        features: [
            'Unlimited reviews / month',
            'Auto-review on every PR open & push',
            'Groq + GPT-4o-mini model option',
            'Bot PR reviews (Dependabot, Renovate)',
            'Up to 3 team members',
            'Email support',
        ],
    },
    team: {
        name: 'Team',
        monthlyPrice: 19,
        annualPrice: 15,
        features: [
            'Everything in Pro',
            'GPT-4o model option',
            'Up to 10 team members',
            'Custom review skills',
            'Analytics dashboard',
            'Priority email support',
        ],
    },
};

function UpgradeContent() {
    const router = useRouter();
    const params = useSearchParams();
    const plan = (params.get('plan') || 'pro') as 'pro' | 'team';
    const billing = (params.get('billing') || 'monthly') as 'monthly' | 'annual';

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isAuthenticated()) {
            router.push('/');
        }
    }, [router]);

    const details = PLAN_DETAILS[plan] || PLAN_DETAILS.pro;
    const usdPrice = billing === 'annual' ? details.annualPrice : details.monthlyPrice;

    async function loadRazorpayScript(): Promise<boolean> {
        return new Promise((resolve) => {
            if (window.Razorpay) return resolve(true);
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    }

    async function handlePayment() {
        setLoading(true);
        setError(null);

        try {
            // 1. Load Razorpay script
            const loaded = await loadRazorpayScript();
            if (!loaded) {
                throw new Error('Failed to load payment gateway. Please check your connection.');
            }

            // 2. Create order on backend
            const order = await apiPost<CreateOrderResponse>('/api/payments/create-order', {
                plan,
                billingCycle: billing
            });

            // 3. Open Razorpay checkout
            await new Promise<void>((resolve, reject) => {
                const rzp = new window.Razorpay({
                    key: order.key,
                    amount: order.amount,
                    currency: order.currency,
                    order_id: order.orderId,
                    name: 'Sentinel by Ninexgo',
                    description: `${details.name} Plan — ${billing === 'annual' ? 'Annual' : 'Monthly'}`,
                    theme: { color: '#18181b' },
                    handler: async (response) => {
                        try {
                            // 4. Verify payment on backend
                            const result = await apiPost<VerifyPaymentResponse>('/api/payments/verify', {
                                razorpayOrderId: response.razorpay_order_id,
                                razorpayPaymentId: response.razorpay_payment_id,
                                razorpaySignature: response.razorpay_signature,
                                plan,
                                billingCycle: billing
                            });

                            if (!result.success) {
                                throw new Error('Payment verification failed');
                            }

                            // 5. Update local session with new plan + token
                            setAuth(result.token, result.plan);

                            resolve();
                            router.push('/dashboard?upgraded=1');
                        } catch (err) {
                            reject(err);
                        }
                    },
                    modal: {
                        ondismiss: () => {
                            reject(new Error('Payment cancelled'));
                        }
                    }
                });

                rzp.open();
            });

        } catch (err) {
            const msg = err instanceof Error ? err.message : 'Payment failed';
            if (msg !== 'Payment cancelled') {
                setError(msg);
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950 px-6 py-16">
            <div className="w-full max-w-md">
                {/* Back link */}
                <a
                    href="/pricing"
                    className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 mb-8 inline-block"
                >
                    ← Back to pricing
                </a>

                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-xl">
                            Upgrade to {details.name}
                        </CardTitle>
                        <div className="mt-2">
                            <span className="text-3xl font-bold">${usdPrice}</span>
                            <span className="text-sm text-zinc-500 ml-1">/mo</span>
                            <p className="text-xs text-zinc-400 mt-0.5">
                                {billing === 'annual'
                                    ? `billed $${usdPrice * 12}/year · save 20%`
                                    : 'billed monthly · INR equivalent charged at live rate'}
                            </p>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        {/* Features */}
                        <ul className="space-y-2">
                            {details.features.map((f) => (
                                <li key={f} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                    <Check className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                                    {f}
                                </li>
                            ))}
                        </ul>

                        {/* Error */}
                        {error && (
                            <div className="flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 px-4 py-3 text-sm text-red-700 dark:text-red-400">
                                <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                                {error}
                            </div>
                        )}

                        {/* Pay button */}
                        <Button
                            className="w-full"
                            onClick={handlePayment}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                    Processing…
                                </>
                            ) : (
                                `Pay $${usdPrice} with Razorpay`
                            )}
                        </Button>

                        <p className="text-center text-xs text-zinc-400">
                            Secured by Razorpay · Cancel anytime
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default function UpgradePage() {
    return (
        <Suspense>
            <UpgradeContent />
        </Suspense>
    );
}
