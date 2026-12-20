import { LanguageProvider } from "@/components/layout/LanguageProvider";
import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import PageTransition from "@/components/layout/PageTransition";

import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL("https://joseacostportfolio.vercel.app"),
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-scroll-behavior="smooth">
            <body>
                <LanguageProvider>
                    <PageTransition>{children}</PageTransition>
                </LanguageProvider>
                <Analytics />
            </body>
        </html>
    );
}
