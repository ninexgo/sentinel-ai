export default function Footer() {
    return (
        <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
            <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-400">
                <div className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo.svg" alt="Sentinel" className="h-5 w-5" />
                    <span className="font-medium text-zinc-600 dark:text-zinc-300">Sentinel</span>
                </div>

                <p>© 2026 <a href="https://ninexgo.com" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">ninexgo</a>. All rights reserved.</p>

                <div className="flex items-center gap-5">
                    <a href={`https://github.com/apps/${process.env.NEXT_PUBLIC_GITHUB_APP_SLUG}/installations/new`} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">
                        Install
                    </a>
                    <a href="mailto:support@ninexgo.com" className="hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">
                        Support
                    </a>
                </div>
            </div>
        </footer>
    );
}
