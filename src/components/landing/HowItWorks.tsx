const API_URL = process.env.NEXT_PUBLIC_API_URL;

const steps = [
    {
        step: '01',
        title: 'Install the GitHub App',
        description: 'One-click install on your repos. Sentinel gets access to read your PRs and post review comments.',
    },
    {
        step: '02',
        title: 'Open a Pull Request',
        description: 'Comment /sentinel review on any PR. Sentinel detects your tech stack and applies the right review rules.',
    },
    {
        step: '03',
        title: 'Get inline comments',
        description: 'Critical bugs appear as inline comments on the exact line. A summary shows all issues grouped by severity.',
    },
];

export default function HowItWorks() {
    return (
        <section className="px-6 py-20">
            <div className="mx-auto max-w-4xl">
                <h2 className="text-center text-3xl font-bold tracking-tight mb-4">
                    Up and running in 2 minutes
                </h2>
                <p className="text-center text-zinc-500 dark:text-zinc-400 mb-14">
                    No config files. No YAML. Just install and review.
                </p>

                <div className="relative">
                    {/* Connector line */}
                    <div className="absolute left-8 top-10 bottom-10 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:block" />

                    <div className="flex flex-col gap-10">
                        {steps.map((s) => (
                            <div key={s.step} className="flex items-start gap-6">
                                <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-lg z-10">
                                    {s.step}
                                </div>
                                <div className="pt-3">
                                    <h3 className="font-semibold text-lg mb-1">{s.title}</h3>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-lg">{s.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <a
                        href={`${API_URL}/api/auth/github?state=web`}
                        className="inline-flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-white px-8 py-3.5 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-zinc-100 transition-colors"
                    >
                        Get started for free →
                    </a>
                    <p className="mt-3 text-xs text-zinc-400">50 reviews/month free · No credit card</p>
                </div>
            </div>
        </section>
    );
}
