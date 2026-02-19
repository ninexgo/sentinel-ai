import { Target, VolumeX, Zap, Code2, Gift, Lock, type LucideIcon } from 'lucide-react';

const features: { icon: LucideIcon; title: string; description: string }[] = [
    {
        icon: Target,
        title: 'Skill-driven reviews',
        description: 'Knows the difference between React components, TypeScript utilities, Express APIs, and database models. Uses the right ruleset for each.',
    },
    {
        icon: VolumeX,
        title: 'Zero noise',
        description: 'Suppresses generic advice like "add PropTypes" or "consider caching". Only flags issues it can prove are real bugs.',
    },
    {
        icon: Zap,
        title: 'Instant on every PR',
        description: 'Type /sentinel review on any PR comment to trigger a full review. Critical issues appear as inline comments exactly where the bug is.',
    },
    {
        icon: Code2,
        title: 'VSCode extension',
        description: 'Review any open file directly in your IDE without touching GitHub. Get feedback before you even push.',
    },
    {
        icon: Gift,
        title: 'Generous free tier',
        description: "50 reviews per month, unlimited files per PR, powered by Groq's blazing-fast Llama 3.3 70B. No credit card required.",
    },
    {
        icon: Lock,
        title: 'Your code stays private',
        description: 'Code is sent to the LLM for review and immediately discarded. Nothing is stored or used for training.',
    },
];

export default function Features() {
    return (
        <section className="px-6 py-20 bg-zinc-50 dark:bg-zinc-900/50">
            <div className="mx-auto max-w-5xl">
                <h2 className="text-center text-3xl font-bold tracking-tight mb-4">
                    Built for developers who hate noise
                </h2>
                <p className="text-center text-zinc-500 dark:text-zinc-400 mb-14 max-w-xl mx-auto">
                    Most AI code review tools flood you with obvious suggestions. Sentinel only tells you what matters.
                </p>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((f) => (
                        <div
                            key={f.title}
                            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6"
                        >
                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                                <f.icon className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
                            </div>
                            <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-50">{f.title}</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
