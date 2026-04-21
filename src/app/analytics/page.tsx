'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BarChart3, FileCode, AlertTriangle, Zap, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getToken, clearAuth } from '@/lib/auth';
import { apiFetch, type AnalyticsOverview, type AnalyticsDailyPoint, type AnalyticsRepo, type AnalyticsModel } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';

const DAYS_OPTIONS = [7, 14, 30, 90] as const;
type Days = typeof DAYS_OPTIONS[number];

function StatCard({
    label,
    value,
    sub,
    icon: Icon,
    delta,
}: {
    label: string;
    value: string | number;
    sub?: string;
    icon: React.ElementType;
    delta?: number | null;
}) {
    return (
        <Card>
            <CardContent className="pt-5 pb-4">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs text-zinc-500 mb-1">{label}</p>
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{value}</p>
                        {sub && <p className="text-xs text-zinc-400 mt-0.5">{sub}</p>}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <Icon className="h-4 w-4 text-zinc-400" />
                        {delta != null && (
                            <span className={`flex items-center gap-0.5 text-xs font-medium ${delta > 0 ? 'text-emerald-500' : delta < 0 ? 'text-red-500' : 'text-zinc-400'}`}>
                                {delta > 0 ? <TrendingUp className="h-3 w-3" /> : delta < 0 ? <TrendingDown className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                                {Math.abs(delta)}%
                            </span>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function MiniBar({ value, max, className = '' }: { value: number; max: number; className?: string }) {
    const pct = max > 0 ? Math.round((value / max) * 100) : 0;
    return (
        <div className="flex items-center gap-2">
            <div className={`flex-1 h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 ${className}`}>
                <div
                    className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                    style={{ width: `${pct}%` }}
                />
            </div>
            <span className="text-xs text-zinc-500 w-8 text-right">{pct}%</span>
        </div>
    );
}

export default function AnalyticsPage() {
    const router = useRouter();
    const [days, setDays] = useState<Days>(30);
    const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
    const [daily, setDaily] = useState<AnalyticsDailyPoint[]>([]);
    const [repos, setRepos] = useState<AnalyticsRepo[]>([]);
    const [models, setModels] = useState<AnalyticsModel[]>([]);
    const [loading, setLoading] = useState(true);
    const [forbidden, setForbidden] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!getToken()) {
            router.push('/');
        }
    }, [router]);

    useEffect(() => {
        setLoading(true);
        setError(null);

        Promise.all([
            apiFetch<{ overview: AnalyticsOverview }>(`/api/analytics/overview?days=${days}`),
            apiFetch<{ daily: AnalyticsDailyPoint[] }>(`/api/analytics/daily?days=${days}`),
            apiFetch<{ repos: AnalyticsRepo[] }>(`/api/analytics/repos?days=${days}`),
            apiFetch<{ models: AnalyticsModel[] }>(`/api/analytics/models?days=${days}`),
        ])
            .then(([ov, d, r, m]) => {
                setOverview(ov.overview);
                setDaily(d.daily);
                setRepos(r.repos);
                setModels(m.models);
            })
            .catch(async (err: Error) => {
                if (err.message.includes('403') || err.message.toLowerCase().includes('team')) {
                    setForbidden(true);
                } else {
                    setError(err.message);
                }
            })
            .finally(() => setLoading(false));
    }, [days]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-900 dark:border-white border-t-transparent" />
            </div>
        );
    }

    if (forbidden) {
        return (
            <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950">
                <div className="flex-1 flex items-center justify-center flex-col gap-4 px-6 text-center">
                    <BarChart3 className="h-12 w-12 text-zinc-300" />
                    <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Analytics — Team Plan</h1>
                    <p className="text-sm text-zinc-500 max-w-sm">
                        Detailed analytics are available on the <strong>Team</strong> and <strong>Enterprise</strong> plans.
                    </p>
                    <Button asChild>
                        <a href="/upgrade?plan=team&billing=monthly">Upgrade to Team →</a>
                    </Button>
                    <a href="/dashboard" className="text-sm text-zinc-400 hover:text-zinc-600">
                        ← Back to dashboard
                    </a>
                </div>
                <Footer />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center flex-col gap-3">
                <p className="text-zinc-500 text-sm">{error}</p>
                <Button variant="ghost" size="sm" onClick={() => { clearAuth(); router.push('/'); }}>
                    Sign out
                </Button>
            </div>
        );
    }

    const maxDailyReviews = Math.max(...daily.map(d => d.reviews), 1);
    const maxRepoReviews = Math.max(...repos.map(r => r.reviews), 1);
    const totalModelReviews = models.reduce((s, m) => s + m.reviews, 0) || 1;

    return (
        <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950">
            <main className="flex-1">
                <div className="mx-auto max-w-5xl px-6 py-12">

                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">Analytics</h1>
                            <p className="text-sm text-zinc-500 mt-0.5">Review activity for your repositories</p>
                        </div>
                        <div className="flex items-center gap-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg p-1">
                            {DAYS_OPTIONS.map(d => (
                                <button
                                    key={d}
                                    onClick={() => setDays(d)}
                                    className={`px-3 py-1 text-xs rounded-md font-medium transition-colors ${
                                        days === d
                                            ? 'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900'
                                            : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
                                    }`}
                                >
                                    {d}d
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Overview stats */}
                    {overview && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                            <StatCard
                                label="Total Reviews"
                                value={overview.totalReviews.toLocaleString()}
                                icon={BarChart3}
                                delta={overview.reviewsDeltaPct}
                                sub={`${overview.prsReviewed} PRs`}
                            />
                            <StatCard
                                label="Files Reviewed"
                                value={overview.totalFiles.toLocaleString()}
                                icon={FileCode}
                                sub={`${overview.reposActive} repos`}
                            />
                            <StatCard
                                label="Issues Found"
                                value={overview.totalIssues.toLocaleString()}
                                icon={AlertTriangle}
                                sub={overview.totalReviews > 0 ? `${(overview.totalIssues / overview.totalReviews).toFixed(1)} per review` : undefined}
                            />
                            <StatCard
                                label="Tokens Used"
                                value={overview.totalTokens >= 1_000_000
                                    ? `${(overview.totalTokens / 1_000_000).toFixed(1)}M`
                                    : `${(overview.totalTokens / 1000).toFixed(0)}K`}
                                icon={Zap}
                                sub={overview.totalCostUsd > 0 ? `$${overview.totalCostUsd.toFixed(4)} cost` : 'Free tier'}
                            />
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                        {/* Daily activity */}
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium">Daily Reviews</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {daily.length === 0 ? (
                                    <p className="text-xs text-zinc-400 py-4 text-center">No reviews in this period</p>
                                ) : (
                                    <div className="space-y-1.5">
                                        {daily.slice(-14).map(d => (
                                            <div key={d.date} className="flex items-center gap-2 text-xs">
                                                <span className="text-zinc-400 w-20 shrink-0">
                                                    {new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                </span>
                                                <div className="flex-1 h-4 bg-zinc-100 dark:bg-zinc-800 rounded overflow-hidden">
                                                    <div
                                                        className="h-full bg-zinc-800 dark:bg-zinc-200 rounded"
                                                        style={{ width: `${Math.max((d.reviews / maxDailyReviews) * 100, d.reviews > 0 ? 4 : 0)}%` }}
                                                    />
                                                </div>
                                                <span className="text-zinc-500 w-6 text-right">{d.reviews}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Model usage */}
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium">Model Usage</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {models.length === 0 ? (
                                    <p className="text-xs text-zinc-400 py-4 text-center">No data for this period</p>
                                ) : (
                                    <div className="space-y-3">
                                        {models.map(m => (
                                            <div key={`${m.provider}-${m.model}`}>
                                                <div className="flex justify-between text-xs mb-1">
                                                    <span className="text-zinc-700 dark:text-zinc-300 font-medium">{m.model}</span>
                                                    <span className="text-zinc-400">{m.reviews} reviews</span>
                                                </div>
                                                <MiniBar value={m.reviews} max={totalModelReviews} />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Repos table */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Top Repositories</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            {repos.length === 0 ? (
                                <p className="text-xs text-zinc-400 py-8 text-center">No repository data for this period</p>
                            ) : (
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-zinc-100 dark:border-zinc-800">
                                            <th className="text-left text-xs text-zinc-400 font-normal px-6 py-2">Repository</th>
                                            <th className="text-right text-xs text-zinc-400 font-normal px-4 py-2">Reviews</th>
                                            <th className="text-right text-xs text-zinc-400 font-normal px-4 py-2">Issues</th>
                                            <th className="text-right text-xs text-zinc-400 font-normal px-4 py-2 hidden sm:table-cell">Last Review</th>
                                            <th className="text-right text-xs text-zinc-400 font-normal px-6 py-2">Activity</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {repos.map((r, i) => (
                                            <tr
                                                key={r.repo}
                                                className={`${i < repos.length - 1 ? 'border-b border-zinc-50 dark:border-zinc-800/50' : ''}`}
                                            >
                                                <td className="px-6 py-3">
                                                    <span className="font-medium text-zinc-800 dark:text-zinc-200 text-xs">{r.repo}</span>
                                                </td>
                                                <td className="text-right px-4 py-3 text-zinc-600 dark:text-zinc-400 text-xs">{r.reviews}</td>
                                                <td className="text-right px-4 py-3 text-xs">
                                                    <span className={r.issues > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-zinc-400'}>
                                                        {r.issues}
                                                    </span>
                                                </td>
                                                <td className="text-right px-4 py-3 text-zinc-400 text-xs hidden sm:table-cell">
                                                    {new Date(r.lastReviewed).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                </td>
                                                <td className="px-6 py-3">
                                                    <MiniBar value={r.reviews} max={maxRepoReviews} />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </CardContent>
                    </Card>

                    <div className="mt-6 text-center">
                        <a href="/dashboard" className="text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
                            ← Back to dashboard
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
