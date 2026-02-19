'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { setAuth, isAuthenticated } from '@/lib/auth';
import Hero from '@/components/landing/Hero';
import Features from '@/components/landing/Features';
import HowItWorks from '@/components/landing/HowItWorks';
import Footer from '@/components/Footer';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        // Handle OAuth redirect — backend sends ?token=JWT&plan=free back here
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');
        const plan = params.get('plan');

        if (token) {
            setAuth(token, plan || 'free');
            window.history.replaceState({}, '', '/');
            router.push('/dashboard');
            return;
        }

        if (isAuthenticated()) {
            router.push('/dashboard');
        }
    }, [router]);

    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
            {/* Nav */}
            <nav className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo.svg" alt="Sentinel" className="h-7 w-7" />
                    <span className="font-semibold text-zinc-900 dark:text-zinc-50">Sentinel</span>
                </div>
                <a
                    href={`${API_URL}/api/auth/github?state=web`}
                    className="rounded-full bg-zinc-900 dark:bg-white px-4 py-2 text-sm font-medium text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors"
                >
                    Sign in
                </a>
            </nav>

            <main className="flex-1">
                <Hero />
                <Features />
                <HowItWorks />
            </main>

            <Footer />
        </div>
    );
}
