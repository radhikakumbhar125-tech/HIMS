import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'DatagenixAI HIMS | Hospital Information Management System',
  description: 'A comprehensive, professional hospital information management system driven by AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <SidebarNav />
            <SidebarInset className="flex flex-col flex-1 overflow-hidden">
              <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-2 border-b bg-background/95 px-6 backdrop-blur transition-all">
                <div className="flex items-center gap-4">
                  <SidebarTrigger className="-ml-1" />
                  <div className="h-6 w-px bg-border hidden md:block" />
                  <h1 className="text-lg font-semibold tracking-tight hidden md:block">
                    Hospital Information Management System
                  </h1>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                    <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
                    System Status: Operational
                  </div>
                  <button className="relative rounded-full p-2 text-muted-foreground hover:bg-muted transition-colors">
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                    </svg>
                  </button>
                </div>
              </header>
              <main className="flex-1 overflow-y-auto p-6 md:p-8">
                {children}
              </main>
            </SidebarInset>
          </div>
          <Toaster />
        </SidebarProvider>
      </body>
    </html>
  );
}
