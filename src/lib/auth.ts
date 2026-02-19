const TOKEN_KEY = 'sentinel_token';
const PLAN_KEY = 'sentinel_plan';

export function setAuth(token: string, plan: string) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(PLAN_KEY, plan);
}

export function getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
}

export function getPlan(): string {
    if (typeof window === 'undefined') return 'free';
    return localStorage.getItem(PLAN_KEY) || 'free';
}

export function clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(PLAN_KEY);
}

export function isAuthenticated(): boolean {
    return !!getToken();
}
