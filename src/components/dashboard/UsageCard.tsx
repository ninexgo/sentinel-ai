import { BarChart3, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function UsageCard({
    used,
    limit,
    plan,
}: {
    used: number;
    limit: number;
    plan: string;
}) {
    const isPaidPlan = plan !== 'free';
    // Paid plans have no cap — show a soft bar based on a 500 reference point for display
    const displayLimit = isPaidPlan ? Math.max(used, 500) : limit;
    const pct = displayLimit > 0 ? Math.min((used / displayLimit) * 100, 100) : 0;
    const isNearLimit = !isPaidPlan && limit > 0 && (used / limit) >= 0.8;

    return (
        <Card>
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-zinc-500" />
                    <CardTitle className="text-base">Usage this month</CardTitle>
                </div>
                <CardDescription>Resets on the 1st of each month</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="mb-3 flex items-end justify-between">
                    <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">{used}</span>
                    <span className="text-sm text-zinc-400">
                        {isPaidPlan ? 'reviews (unlimited)' : `/ ${limit} reviews`}
                    </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                        className={`h-full rounded-full transition-all ${isNearLimit ? 'bg-orange-500' : 'bg-emerald-500'}`}
                        style={{ width: isPaidPlan ? `${pct}%` : `${pct}%` }}
                    />
                </div>

                {isNearLimit && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-orange-500">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Running low —{' '}
                        <a href="/upgrade?plan=pro&billing=monthly" className="underline underline-offset-2 hover:text-orange-600">
                            upgrade to Pro
                        </a>{' '}
                        for unlimited reviews
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
