import type { Metadata } from "next";
import { siteName, siteUrl } from "@/lib/site";
import TawkWidget from "@/components/layout/TawkWidget";
import Footer from "@/components/site/Footer";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: "Khanifan's Portfolio", template: "%s | Khanifan" },
    description: "AI Engineering, Machine Learning, and Computer Vision portfolio of Khanifan.",
    openGraph: {
        type: "website",
        url: siteUrl,
        siteName,
        title: "Khanifan's Portfolio",
        description: "AI Engineering, Machine Learning, and Computer Vision portfolio of Khanifan.",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Khanifan's Portfolio",
        description: "AI Engineering, Machine Learning, and Computer Vision portfolio of Khanifan.",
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
