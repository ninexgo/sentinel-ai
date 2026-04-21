'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Sparkles, CreditCard, BarChart3, Loader2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { apiPost } from '@/lib/api';
import { setAuth } from '@/lib/auth';
import type { PlanId } from '@/lib/api';

const PLAN_DETAILS: Record<PlanId, {
    label: string;
    badgeClass: string;
    features: string[];
    cta: boolean;
    ctaLabel: string;
    ctaHref: string;
}> = {
    free: {
        label: 'Free',
        badgeClass: 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-0',
        features: [
            '50 reviews / month',
            'Manual review via /sentinel review',
            'Groq Llama 3.3 70B model',
            'GitHub App + VS Code extension',
        ],
        cta: true,
        ctaLabel: 'Upgrade to Pro',
        ctaHref: '/upgrade?plan=pro&billing=monthly',
    },
    pro: {
        label: 'Pro',
        badgeClass: 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
        features: [
            'Unlimited reviews / month',
            'Auto-review on PR open & push',
            'GPT-4o-mini model option',
            'Up to 3 team members',
        ],
        cta: false,
        ctaLabel: '',
        ctaHref: '',
    },
    team: {
        label: 'Team',
        badgeClass: 'bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800',
        features: [
            'Unlimited reviews / month',
            'GPT-4o model option',
            'Up to 10 team members',
            'Custom skills + analytics',
        ],
        cta: false,
        ctaLabel: '',
        ctaHref: '',
    },
    enterprise: {
        label: 'Enterprise',
        badgeClass: 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
        features: [
            'Unlimited reviews',
            'Claude 3.5 Sonnet model',
            'Custom skills + SSO',
            'SLA + dedicated support',
        ],
        cta: false,
        ctaLabel: '',
        ctaHref: '',
    },
};

// Cancel is self-service for Pro/Team only. Enterprise needs support intervention.
const SELF_CANCEL_PLANS: PlanId[] = ['pro', 'team'];

type CancelState = 'idle' | 'confirming' | 'loading' | 'done';

export default function PlanCard({ plan }: { plan: PlanId }) {
    const details = PLAN_DETAILS[plan] || PLAN_DETAILS.free;
    const isSelfCancel = SELF_CANCEL_PLANS.includes(plan);
    const isEnterprise = plan === 'enterprise';
    const router = useRouter();

    const [cancelState, setCancelState] = useState<CancelState>('idle');
    const [cancelError, setCancelError] = useState<string | null>(null);

    async function handleCancel() {
        setCancelState('loading');
        setCancelError(null);
        try {
            const result = await apiPost<{ success: boolean; token: string }>(
                '/api/payments/cancel',
                {}
            );
            setAuth(result.token, 'free'); // update localStorage with downgraded token
            setCancelState('done');
            // Soft refresh — re-fetches server data without a full page reload
            setTimeout(() => router.refresh(), 1800);
        } catch (err) {
            setCancelError(err instanceof Error ? err.message : 'Failed to cancel. Please try again.');
            setCancelState('idle');
        }
    }

    return (
        <Card>
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-zinc-500" />
                        <CardTitle className="text-base">Your Plan</CardTitle>
                    </div>
                    <Badge variant="outline" className={details.badgeClass}>
                        {details.label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <ul className="mb-5 space-y-1.5">
                    {details.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                            <Check className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                            {f}
                        </li>
                    ))}
                </ul>

                {details.cta && (
                    <Button asChild className="w-full gap-2">
                        <a href={details.ctaHref}>
                            <Sparkles className="h-4 w-4" />
                            {details.ctaLabel}
                        </a>
                    </Button>
                )}

                {['team', 'enterprise'].includes(plan) && (
                    <Button asChild variant="outline" className="w-full gap-2 mt-2">
                        <a href="/analytics">
                            <BarChart3 className="h-4 w-4" />
                            View Analytics
                        </a>
                    </Button>
                )}

                {/* Cancel / manage subscription */}
                {(isSelfCancel || isEnterprise) && (
                    <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">

                        {/* Enterprise: no self-serve cancel */}
                        {isEnterprise && (
                            <p className="text-xs text-zinc-400 text-center">
                                To cancel,{' '}
                                <a
                                    href="mailto:support@ninexgo.com"
                                    className="underline hover:text-zinc-600 dark:hover:text-zinc-300"
                                >
                                    contact support
                                </a>
                            </p>
                        )}

                        {/* Pro / Team: self-serve cancel flow */}
                        {isSelfCancel && (
                            <>
                                {cancelState === 'done' && (
                                    <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                        Subscription cancelled. Downgrading to Free…
                                    </div>
                                )}

                                {cancelState === 'loading' && (
                                    <div className="flex items-center justify-center gap-2 text-xs text-zinc-400">
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        Cancelling…
                                    </div>
                                )}

                                {cancelState === 'confirming' && (
                                    <div className="space-y-2">
                                        <p className="text-xs text-zinc-500 text-center">
                                            Cancel now? You&apos;ll lose access to paid features immediately.
                                        </p>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                className="flex-1 text-xs"
                                                onClick={handleCancel}
                                            >
                                                Yes, cancel
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="flex-1 text-xs"
                                                onClick={() => setCancelState('idle')}
                                            >
                                                Keep plan
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {cancelState === 'idle' && (
                                    <>
                                        <button
                                            onClick={() => setCancelState('confirming')}
                                            className="w-full text-xs text-zinc-400 hover:text-red-500 dark:hover:text-red-400 transition-colors text-center"
                                        >
                                            Cancel subscription
                                        </button>
                                        {cancelError && (
                                            <p className="mt-1.5 text-xs text-red-500 text-center">{cancelError}</p>
                                        )}
                                    </>
                                )}
                            </>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
