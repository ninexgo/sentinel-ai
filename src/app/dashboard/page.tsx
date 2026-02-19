'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { getToken, clearAuth } from '@/lib/auth';
import { apiFetch, getReviewLimit, type MeResponse } from '@/lib/api';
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
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const token = getToken();
        if (!token) {
            router.push('/');
            return;
        }

        apiFetch<MeResponse>('/api/auth/me')
            .then(setData)
            .catch(() => setError('Failed to load profile'))
            .finally(() => setLoading(false));
    }, [router]);

    function handleSignOut() {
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

    if (error || !data) {
        return (
            <div className="flex min-h-screen items-center justify-center flex-col gap-4">
                <p className="text-zinc-500">{error || 'Something went wrong'}</p>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                    Sign out and try again
                </Button>
            </div>
        );
    }

    const { user, usage } = data;
    const reviewLimit = getReviewLimit(user.plan);

    return (
        <div className="mx-auto max-w-4xl px-6 py-12">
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
                    <ApiKeyCard token={getToken()!} />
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
