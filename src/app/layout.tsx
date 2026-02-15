import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { generateWebSiteSchema } from "@/lib/structured-data";
import { SearchDialog } from "@/components/search/search-dialog";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yourdomain.com'), // Update with actual domain in production
  title: {
    default: "AI Blog",
    template: "%s | AI Blog",
  },
  description: "AI와 기술에 대한 인사이트를 공유하는 블로그 플랫폼",
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://yourdomain.com',
    siteName: 'AI Blog',
    title: 'AI Blog',
    description: 'AI와 기술에 대한 인사이트를 공유하는 블로그 플랫폼',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Blog',
    description: 'AI와 기술에 대한 인사이트를 공유하는 블로그 플랫폼',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS Feed for AI Blog"
          href="/feed.xml"
        />
        <link
          rel="alternate"
          type="application/atom+xml"
          title="Atom Feed for AI Blog"
          href="/atom.xml"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main>{children}</main>
          <SearchDialog />
        </ThemeProvider>
      </body>
    </html>
  );
}
