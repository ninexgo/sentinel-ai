import { Check, Sparkles, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const PLAN_DETAILS = {
    free: {
        label: 'Free',
        badgeClass: 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-0',
        features: ['50 reviews/month', 'Unlimited files per PR', 'React, TS, Node.js skills', 'Manual review via /sentinel'],
        cta: true,
    },
    pro: {
        label: 'Pro',
        badgeClass: 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
        features: ['500 reviews/month', 'Auto-review on PR open', 'GPT-4o model option', 'Priority support'],
        cta: false,
    },
    enterprise: {
        label: 'Enterprise',
        badgeClass: 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
        features: ['Unlimited reviews', 'Claude 3.5 Sonnet', 'Custom skills', 'SLA + dedicated support'],
        cta: false,
    },
};

export default function PlanCard({ plan }: { plan: 'free' | 'pro' | 'enterprise' }) {
    const details = PLAN_DETAILS[plan] || PLAN_DETAILS.free;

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
                        <a href="mailto:support@ninexgo.com?subject=Sentinel Pro">
                            <Sparkles className="h-4 w-4" />
                            Upgrade to Pro
                        </a>
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
