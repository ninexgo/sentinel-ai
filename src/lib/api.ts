import { getCsrfToken } from './auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch<T>(path: string): Promise<T> {
    // Browser auth uses the HttpOnly cookie (sent via credentials: 'include').
    // Do NOT send Authorization: Bearer from the browser — that would bypass CSRF protection.
    const res = await fetch(`${API_URL}${path}`, {
        credentials: 'include',
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
    const csrfToken = getCsrfToken();
    const res = await fetch(`${API_URL}${path}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            // CSRF double-submit: middleware validates this against the sentinel_csrf cookie
            ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {})
        },
        body: JSON.stringify(body)
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error((err as { error?: string }).error || `API error: ${res.status}`);
    }
    return res.json();
}

export type PlanId = 'free' | 'pro' | 'team' | 'enterprise';

export type MeResponse = {
    success: boolean;
    token: string | null;
    user: {
        id: number;
        username: string;
        name: string;
        email: string;
        avatarUrl: string;
        plan: PlanId;
    };
    usage: {
        reviewCount: number;
        totalTokens: number;
        totalCost: number;
        reposReviewed: number;
    };
};

export type CreateOrderResponse = {
    success: boolean;
    orderId: string;
    amount: number;
    currency: string;
    plan: string;
    billingCycle: string;
    key: string;
};

export type VerifyPaymentResponse = {
    success: boolean;
    plan: PlanId;
    token: string;
    message: string;
};

export type SubscriptionResponse = {
    success: boolean;
    plan: PlanId;
    planDetails: {
        name: string;
        price: number | string;
        priceAnnual: number | null;
        features: Record<string, unknown>;
    };
    subscription: {
        status: string;
        billingCycle: string;
        amountUsd: number;
        currentPeriodEnd: string;
        cancelledAt: string | null;
    } | null;
};

export type AnalyticsOverview = {
    totalReviews: number;
    totalFiles: number;
    totalIssues: number;
    totalTokens: number;
    totalCostUsd: number;
    reposActive: number;
    prsReviewed: number;
    reviewsDeltaPct: number | null;
};

export type AnalyticsDailyPoint = {
    date: string;
    reviews: number;
    issues: number;
    files: number;
};

export type AnalyticsRepo = {
    repo: string;
    reviews: number;
    files: number;
    issues: number;
    lastReviewed: string;
};

export type AnalyticsModel = {
    provider: string;
    model: string;
    reviews: number;
    tokens: number;
    costUsd: number;
};

// Free plan has a 50 review/month cap; all paid plans are unlimited
const PLAN_LIMITS: Record<string, number> = {
    free: 50,
    pro: Infinity,
    team: Infinity,
    enterprise: Infinity
};

export function getReviewLimit(plan: string): number {
    return PLAN_LIMITS[plan] ?? 50;
}
