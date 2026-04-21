'use client';

import { useState } from 'react';
import { Check, Sparkles, Users, Building2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type BillingCycle = 'monthly' | 'annual';

const PLANS = [
    {
        id: 'free',
        name: 'Free',
        icon: null,
        monthlyPrice: 0,
        annualPrice: 0,
        description: 'For developers getting started',
        badge: null,
        features: [
            '50 reviews / month',
            'Manual review via /sentinel review',
            'Groq Llama 3.3 70B model',
            'GitHub App integration',
            'VS Code extension',
            'Unlimited repos',
        ],
        cta: 'Get Started Free',
        ctaHref: (billing: BillingCycle) => `${API_URL}/api/auth/github?state=web`,
        ctaVariant: 'outline' as const,
        highlight: false,
    },
    {
        id: 'pro',
        name: 'Pro',
        icon: Sparkles,
        monthlyPrice: 10,
        annualPrice: 8,
        description: 'For developers who want automatic reviews',
        badge: 'Most Popular',
        features: [
            'Unlimited reviews / month',
            'Auto-review on every PR open & push',
            'Groq + GPT-4o-mini model option',
            'Bot PR reviews (Dependabot, Renovate)',
            'Up to 3 team members',
            'Email support',
            '90-day review history',
        ],
        cta: 'Upgrade to Pro',
        ctaHref: (billing: BillingCycle) => `/upgrade?plan=pro&billing=${billing}`,
        ctaVariant: 'default' as const,
        highlight: true,
    },
    {
        id: 'team',
        name: 'Team',
        icon: Users,
        monthlyPrice: 19,
        annualPrice: 15,
        description: 'For growing teams that need more power',
        badge: null,
        features: [
            'Everything in Pro',
            'GPT-4o model option',
            'Up to 10 team members',
            'Custom review skills',
            'Analytics dashboard',
            'Priority email support',
            '365-day review history',
        ],
        cta: 'Upgrade to Team',
        ctaHref: (billing: BillingCycle) => `/upgrade?plan=team&billing=${billing}`,
        ctaVariant: 'outline' as const,
        highlight: false,
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        icon: Building2,
        monthlyPrice: null,
        annualPrice: null,
        description: 'For large teams and organizations',
        badge: null,
        features: [
            'Everything in Team',
            'Unlimited team members',
            'Claude 3.5 Sonnet model',
            'SSO / SAML',
            'SLA + dedicated support',
            'On-premise option',
            'Audit logs',
        ],
        cta: 'Contact Sales',
        ctaHref: (_billing: BillingCycle) => 'mailto:sales@ninexgo.com?subject=Sentinel Enterprise',
        ctaVariant: 'outline' as const,
        highlight: false,
    },
];

export default function PricingPage() {
    const [billing, setBilling] = useState<BillingCycle>('monthly');

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
            {/* Nav */}
            <nav className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800">
                <a href="/" className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo.svg" alt="Sentinel" className="h-7 w-7" />
                    <span className="font-semibold text-zinc-900 dark:text-zinc-50">Sentinel</span>
                </a>
                <div className="flex items-center gap-4">
                    <a href="/pricing" className="text-sm font-medium text-zinc-900 dark:text-zinc-50">Pricing</a>
                    <a
                        href={`${API_URL}/api/auth/github?state=web`}
                        className="rounded-full bg-zinc-900 dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors"
                    >
                        Sign in
                    </a>
                </div>
            </nav>

            <main className="flex-1 px-6 py-16">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight mb-4">
                        Simple, transparent pricing
                    </h1>
                    <p className="text-lg text-zinc-500 dark:text-zinc-400">
                        Start free. Upgrade when auto-review saves you more time than it costs.
                    </p>

                    {/* Billing toggle */}
                    <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-zinc-200 dark:border-zinc-700 p-1 bg-zinc-50 dark:bg-zinc-900">
                        <button
                            onClick={() => setBilling('monthly')}
                            className={`rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${
                                billing === 'monthly'
                                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                                    : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                            }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBilling('annual')}
                            className={`rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${
                                billing === 'annual'
                                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                                    : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                            }`}
                        >
                            Annual
                            <span className="ml-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">−20%</span>
                        </button>
                    </div>
                </div>

                {/* Plan cards */}
                <div className="mx-auto max-w-6xl grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {PLANS.map((plan) => {
                        const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
                        const Icon = plan.icon;

                        return (
                            <Card
                                key={plan.id}
                                className={`relative flex flex-col ${
                                    plan.highlight
                                        ? 'border-zinc-900 dark:border-white ring-1 ring-zinc-900 dark:ring-white'
                                        : ''
                                }`}
                            >
                                {plan.badge && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <Badge className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs px-3">
                                            {plan.badge}
                                        </Badge>
                                    </div>
                                )}

                                <CardHeader className="pb-4">
                                    <div className="flex items-center gap-2 mb-3">
                                        {Icon && <Icon className="h-4 w-4 text-zinc-500" />}
                                        <CardTitle className="text-base">{plan.name}</CardTitle>
                                    </div>

                                    <div className="mb-1">
                                        {price !== null ? (
                                            <>
                                                <span className="text-3xl font-bold">${price}</span>
                                                <span className="text-sm text-zinc-500 dark:text-zinc-400 ml-1">/mo</span>
                                                {billing === 'annual' && price > 0 && (
                                                    <p className="text-xs text-zinc-400 mt-0.5">
                                                        billed ${price * 12}/year
                                                    </p>
                                                )}
                                            </>
                                        ) : (
                                            <span className="text-2xl font-bold">Custom</span>
                                        )}
                                    </div>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{plan.description}</p>
                                </CardHeader>

                                <CardContent className="flex flex-col flex-1">
                                    <ul className="space-y-2 mb-6 flex-1">
                                        {plan.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                                <Check className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <Button
                                        asChild
                                        variant={plan.ctaVariant}
                                        className="w-full"
                                    >
                                        <a href={plan.ctaHref(billing)}>
                                            {plan.cta}
                                        </a>
                                    </Button>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Comparison note */}
                <p className="text-center text-sm text-zinc-400 mt-10">
                    33% cheaper than CodeRabbit · No per-seat pricing · Cancel anytime
                </p>
            </main>

            <Footer />
        </div>
    );
}
