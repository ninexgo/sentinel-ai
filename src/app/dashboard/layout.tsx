import Footer from '@/components/Footer';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950">
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
