import Script from "next/script";
import { Barlow, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const GA_ID = "G-MXJF4Y2JQ6";

/* Slightly condensed and industrial, so it reads as a quieter relative of
   the Thunder display face rather than a generic grotesk. Barlow isn't a
   variable font, so every weight the styles use must be listed. */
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
  metadataBase: new URL("https://www.zachmoodie.com"),
  title: "Zach Moodie | Full-Stack Web Developer",
  description:
    "The personal and professional portfolio of Full-Stack Web Developer Zach Moodie.",
  openGraph: {
    type: "website",
    siteName: "Zach Moodie",
    locale: "en_US",
    url: "https://www.zachmoodie.com",
    title: "Zach Moodie | Full-Stack Web Developer",
    description:
      "The personal and professional portfolio of Full-Stack Web Developer Zach Moodie.",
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
        {/* First stop in the tab order on every page. Each page's <main> has
            id="main-content" and tabIndex={-1} so it can take focus. */}
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
