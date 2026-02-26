import { Code2, Puzzle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const GITHUB_APP_SLUG = process.env.NEXT_PUBLIC_GITHUB_APP_SLUG;

export default function InstallCard() {
    return (
        <Card>
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                    <Puzzle className="h-4 w-4 text-zinc-500" />
                    <CardTitle className="text-base">Install on GitHub Repos</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Install the Sentinel GitHub App to start reviewing PRs. Then comment{' '}
                        <code className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-xs">
                            /sentinel review
                        </code>{' '}
                        on any PR.
                    </p>
                    <div className="flex gap-3 flex-shrink-0">
                        <Button asChild className="gap-2 whitespace-nowrap">
                            <a
                                href={`https://github.com/apps/${GITHUB_APP_SLUG}/installations/new`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <GitHubIcon />
                                Install GitHub App
                            </a>
                        </Button>
                        <Button asChild variant="outline" className="gap-2 whitespace-nowrap">
                            <a
                                href="https://marketplace.visualstudio.com/items?itemName=ninexgo.sentinel-ai-review"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Code2 className="h-4 w-4" />
                                VSCode Extension
                            </a>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function GitHubIcon() {
    return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
        </svg>
    );
}
