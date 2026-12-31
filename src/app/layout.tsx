import type { Metadata } from "next";
import { siteName, siteUrl } from "@/lib/site";
import TawkWidget from "@/components/layout/TawkWidget";
import Footer from "@/components/site/Footer";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: "Khanifan's Portfolio", template: "%s | Khanifan" },
    description: "From my first Hello World to a lab of AI agents: projects, mistakes and what I learned.",
    openGraph: {
        type: "website",
        url: siteUrl,
        siteName,
        title: "Khanifan: I build AI. Then I check if it lies.",
        description: "From my first Hello World to a lab of AI agents: projects, mistakes and what I learned.",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Khanifan: I build AI. Then I check if it lies.",
        description: "From my first Hello World to a lab of AI agents: projects, mistakes and what I learned.",
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                {children}
                <Footer />
                <TawkWidget />
            </body>
        </html>
    );
}
