import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nextgen-ai.example.com"),
  title: {
    default: "NextGen AI - Enterprise AI Workflow Automation",
    template: "%s | NextGen AI",
  },
  description:
    "NextGen AI is the leading enterprise AI platform for automating data pipelines, predictive analytics, and complex workflows. Trusted by 2,000+ companies to save time and unlock insights.",
  keywords: [
    "AI",
    "enterprise AI",
    "workflow automation",
    "data pipeline",
    "predictive analytics",
    "machine learning",
    "SaaS",
    "business intelligence",
    "no-code",
  ],
  authors: [{ name: "NextGen AI Team" }],
  creator: "NextGen AI",
  publisher: "NextGen AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nextgen-ai.example.com",
    siteName: "NextGen AI",
    title: "NextGen AI - Enterprise AI Workflow Automation",
    description:
      "NextGen AI is the leading enterprise AI platform for automating data pipelines, predictive analytics, and complex workflows. Trusted by 2,000+ companies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NextGen AI - Enterprise AI Workflow Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGen AI - Enterprise AI Workflow Automation",
    description:
      "NextGen AI is the leading enterprise AI platform for automating data pipelines, predictive analytics, and complex workflows.",
    images: ["/twitter-image.png"],
    creator: "@nextgenai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/mask-icon.svg",
        color: "#6366f1",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#0a0a0f] text-white">
        {children}
      </body>
    </html>
  );
}
