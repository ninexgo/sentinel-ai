import { getToken } from './auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch<T>(path: string): Promise<T> {
    const token = getToken();
    const res = await fetch(`${API_URL}${path}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
}

export type MeResponse = {
    success: boolean;
    user: {
        id: number;
        username: string;
        name: string;
        email: string;
        avatarUrl: string;
        plan: 'free' | 'pro' | 'enterprise';
    };
    usage: {
        reviewCount: number;
        totalTokens: number;
        totalCost: number;
        reposReviewed: number;
    };
};

const PLAN_LIMITS: Record<string, number> = { free: 50, pro: 500, enterprise: 999999 };
export function getReviewLimit(plan: string): number {
    return PLAN_LIMITS[plan] ?? 50;
}
