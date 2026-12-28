import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import SkipLink from "@/components/common/SkipLink";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { SITE_URL } from "@/lib/pageMetadata";
import { getContactInfo } from "@/services/dataService";
import { getNavMenus } from "@/services/newsService";
import { Instrument_Sans, Literata } from "next/font/google";

// Self-hosted at build time (no request to Google from visitors) with the real
// weights the site uses, so bold text isn't faked by the browser. The CSS
// variables are read by FONT_SANS / FONT_SERIF in src/theme/tokens.js. Literata
// is only for reading text, so it isn't preloaded on every page.
const sans = Instrument_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const serif = Literata({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], variable: "--font-serif", display: "swap", preload: false });

const SITE_DESCRIPTION =
  "14Labs, Lahore, Pakistan: we design and build AI systems, and publish peer-reviewed research in solar energy forecasting, explainable ML and materials.";
const SOCIAL_DESCRIPTION = "We design and build AI systems and publish peer-reviewed machine learning research, from Lahore, Pakistan.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "14Labs · AI Engineering, Applied Machine Learning & Research",
    // Pages set their own title; this frames it. Without a template every route
    // inherits the bare site name, which is what shipped until now.
    template: "%s · 14Labs",
  },
  description: SITE_DESCRIPTION,
  icons: {
    // Google's favicon crawler looks for /favicon.ico by that exact name.
    // Both files are generated from public/logo-14.png — see scripts/generate-icons.mjs.
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "14Labs",
    url: SITE_URL,
    title: "14Labs",
    description: SOCIAL_DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "14Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@14labs_co",
    title: "14Labs",
    description: SOCIAL_DESCRIPTION,
    images: ["/og.png"],
  },
};

// Without this Google has no declared logo for the domain and picks a page image
// instead — which is how OpenAI's mark ended up on our search result.
const { legalName, registeredAddress } = getContactInfo();

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "14Labs",
  legalName,
  address: {
    "@type": "PostalAddress",
    streetAddress: registeredAddress.street,
    addressLocality: registeredAddress.city,
    addressRegion: registeredAddress.region,
    addressCountry: registeredAddress.countryCode,
  },
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og.png`,
  email: "contact@14labs.co",
  description: SITE_DESCRIPTION,
  sameAs: ["https://x.com/14labs_co", "https://www.linkedin.com/company/14labs", "https://www.youtube.com/@14labs_co"],
};

function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className={`${sans.variable} ${serif.variable}`}>
        <AppRouterCacheProvider>
          <ThemeProvider>
            <SkipLink />
            <Navbar menus={getNavMenus()} />
            <main id="main">{children}</main>
            <Footer />
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

export default RootLayout;
