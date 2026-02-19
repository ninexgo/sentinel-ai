const API_URL = process.env.NEXT_PUBLIC_API_URL;
const GITHUB_APP_SLUG = process.env.NEXT_PUBLIC_GITHUB_APP_SLUG;

export default function Hero() {
    return (
        <section className="flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
            {/* Badge */}
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-4 py-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Now in Beta — Free to use
            </span>

            {/* Headline */}
            <h1 className="max-w-3xl text-5xl font-bold tracking-tight leading-tight sm:text-6xl">
                AI Code Reviews{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                    that find real bugs
                </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Sentinel reviews your GitHub PRs with skill-specific rules — React, TypeScript, Node.js, databases.
                No noise. No hallucinated advice. Just issues that matter.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
                <a
                    href={`${API_URL}/api/auth/github?state=web`}
                    className="flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors"
                >
                    <GitHubIcon />
                    Sign in with GitHub
                </a>
                <a
                    href={`https://github.com/apps/${GITHUB_APP_SLUG}/installations/new`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                >
                    Install GitHub App
                </a>
            </div>

            {/* Social proof placeholder */}
            <p className="mt-8 text-sm text-zinc-400">Free tier · No credit card required · 50 reviews/month</p>
        </section>
    );
}

function GitHubIcon() {
    return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
        </svg>
    );
}
