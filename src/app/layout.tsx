import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from "@/components/ui/toaster"
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent, SidebarHeader, SidebarFooter } from '@/components/ui/sidebar';
import { ChatAssistant } from '@/components/chat-assistant';
import { Bot } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AURA Cafe App',
  description: 'Experience the warmth of artisanal coffee.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900&display=swap" rel="stylesheet" />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body text-foreground antialiased'
        )}
      >
        <SidebarProvider>
          <div className="relative flex min-h-dvh flex-col bg-background">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
           <Sidebar side="right">
            <SidebarContent className="flex flex-col">
              <SidebarHeader>
                 <div className="flex items-center gap-2">
                    <Bot className="w-6 h-6 text-primary" />
                    <h2 className="text-lg font-headline font-semibold">Aura Assistant</h2>
                  </div>
              </SidebarHeader>
              <div className="flex-1 overflow-y-auto">
                <ChatAssistant />
              </div>
              <SidebarFooter className="p-2 border-t">
                  <p className="text-xs text-muted-foreground text-center">
                    AI can make mistakes. Consider checking important information.
                  </p>
              </SidebarFooter>
            </SidebarContent>
          </Sidebar>
          <div className="fixed bottom-4 right-4 z-50">
            <SidebarTrigger className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full w-14 h-14 shadow-lg">
              <Bot className="w-6 h-6" />
            </SidebarTrigger>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
