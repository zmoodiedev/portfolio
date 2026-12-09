import Script from "next/script";
import { Barlow, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const GA_ID = "G-MXJF4Y2JQ6";
const SITE_URL = "https://www.zachmoodie.com";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Zach Moodie",
      url: SITE_URL,
      image: `${SITE_URL}/zmoodie256.jpg`,
      jobTitle: "Front-End Designer & Developer",
      sameAs: [
        "https://github.com/zmoodiedev",
        "https://linkedin.com/in/zachmoodie",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Zach Moodie",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

const body = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const display = localFont({
  src: [
    {
      path: "../src/assets/fonts/Thunder-Bold.woff",
      weight: "700",
      style: "normal",
    },
    {
      path: "../src/assets/fonts/Thunder-ExtraBold.woff",
      weight: "800",
      style: "normal",
    },
    {
      path: "../src/assets/fonts/Thunder-Black.woff",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Zach Moodie | Front-End Designer & Developer",
  description:
    "Zach Moodie is a front-end designer and developer with 10+ years building accessible web apps, design systems, and customer-facing websites with React and Next.js.",
  openGraph: {
    type: "website",
    siteName: "Zach Moodie",
    locale: "en_US",
    url: SITE_URL,
    title: "Zach Moodie | Front-End Designer & Developer",
    description:
      "Zach Moodie is a front-end designer and developer with 10+ years building accessible web apps, design systems, and customer-facing websites with React and Next.js.",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${geistMono.variable} ${display.variable}`}>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
