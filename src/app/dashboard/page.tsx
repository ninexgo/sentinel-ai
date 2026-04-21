'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, CheckCircle2, X } from 'lucide-react';
import { setAuth, clearAuth } from '@/lib/auth';
import { apiFetch, apiPost, getReviewLimit, type MeResponse } from '@/lib/api';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import ApiKeyCard from '@/components/dashboard/ApiKeyCard';
import UsageCard from '@/components/dashboard/UsageCard';
import PlanCard from '@/components/dashboard/PlanCard';
import InstallCard from '@/components/dashboard/InstallCard';

export default function Dashboard() {
    const router = useRouter();
    const [data, setData] = useState<MeResponse | null>(null);
    const [loading, setLoading] = useState(true);
    // Lazy initializer reads the URL once on mount — no setState inside the effect
    const [upgraded, setUpgraded] = useState(() => {
        if (typeof window === 'undefined') return false;
        return new URLSearchParams(window.location.search).get('upgraded') === '1';
    });

    useEffect(() => {
        // Clean the URL so refreshing doesn't re-show the banner
        if (new URLSearchParams(window.location.search).get('upgraded') === '1') {
            window.history.replaceState({}, '', '/dashboard');
        }

        // Cookie is the source of truth — don't gate on localStorage.
        // If the cookie is absent/expired, /me returns 401 and we redirect to /.
        apiFetch<MeResponse>('/api/auth/me')
            .then((d) => {
                // Store token in localStorage for ApiKeyCard display + VS Code / CLI copy.
                if (d.token) setAuth(d.token, d.user.plan);
                setData(d);
            })
            .catch(() => {
                // 401 = no valid cookie → send back to sign-in
                clearAuth();
                router.push('/');
            })
            .finally(() => setLoading(false));
    }, [router]);

    async function handleSignOut() {
        try {
            // Clear server-side cookie via POST — cookie is HttpOnly so JS can't delete it
            await apiPost('/api/auth/logout', {});
        } catch { /* best-effort */ }
        clearAuth();
        router.push('/');
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-900 dark:border-white border-t-transparent" />
            </div>
        );
    }

    if (!data) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-900 dark:border-white border-t-transparent" />
            </div>
        );
    }

    const { user, usage } = data;
    const reviewLimit = getReviewLimit(user.plan);

    return (
        <div className="mx-auto max-w-4xl px-6 py-12">
            {/* Upgrade success banner */}
            {upgraded && (
                <div className="mb-8 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span><strong>Upgrade successful</strong> — your new plan is now active.</span>
                    </div>
                    <button
                        onClick={() => setUpgraded(false)}
                        className="text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300"
                        aria-label="Dismiss"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            )}

            {/* Header */}
            <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{(user.name || user.username).slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="font-semibold text-zinc-900 dark:text-zinc-50">
                            {user.name || user.username}
                        </h1>
                        <p className="text-sm text-zinc-500">@{user.username}</p>
                    </div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-2 text-zinc-400">
                    <LogOut className="h-4 w-4" />
                    Sign out
                </Button>
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                    <ApiKeyCard token={data.token ?? ''} />
                </div>
                <UsageCard
                    used={usage.reviewCount}
                    limit={reviewLimit}
                    plan={user.plan}
                />
                <PlanCard plan={user.plan} />
                <div className="sm:col-span-2">
                    <InstallCard />
                </div>
            </div>
        </div>
    );
}
