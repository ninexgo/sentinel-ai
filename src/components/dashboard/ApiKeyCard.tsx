'use client';

import { useState } from 'react';
import { Copy, Check, Eye, EyeOff, Key } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ApiKeyCard({ token }: { token: string }) {
    const [copied, setCopied] = useState(false);
    const [visible, setVisible] = useState(false);

    async function copy() {
        await navigator.clipboard.writeText(token);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    const masked = token.slice(0, 12) + '••••••••••••••••••••••••••••••••••••••';

    return (
        <Card>
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Key className="h-4 w-4 text-zinc-500" />
                        <CardTitle className="text-base">API Key</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
                        Active
                    </Badge>
                </div>
                <CardDescription>
                    Paste this into the Sentinel VSCode extension settings.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-2">
                    <code className="flex-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 px-4 py-2.5 font-mono text-sm text-zinc-700 dark:text-zinc-300 overflow-hidden text-ellipsis whitespace-nowrap">
                        {visible ? token : masked}
                    </code>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setVisible(!visible)}
                        title={visible ? 'Hide' : 'Show'}
                    >
                        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button onClick={copy} className="min-w-[100px] gap-2">
                        {copied ? (
                            <><Check className="h-4 w-4" /> Copied</>
                        ) : (
                            <><Copy className="h-4 w-4" /> Copy</>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
