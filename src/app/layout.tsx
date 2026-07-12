import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  
  let seoTitle = "Vidyamandir Society - Z.F. Wadia Women's College & N.K. Jhota College";
  let seoDescription = "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts - 75+ years of excellence in women's education. B.Com, M.Com, B.A, M.A programs in Surat, Gujarat.";
  let seoKeywords = ["Vidyamandir Society", "Z.F. Wadia College", "N.K. Jhota College", "Women's College Surat", "Surat girls college", "best college in Surat", "Gujarat commerce college", "B.Com Surat", "M.Com Surat", "B.A", "M.A", "Education"];

  try {
    const res = await fetch(`${backendUrl}/api/settings`, { cache: 'no-store' });
    const data = await res.json();
    if (data.success && data.settings) {
      if (data.settings.seoTitle) seoTitle = data.settings.seoTitle;
      if (data.settings.seoDescription) seoDescription = data.settings.seoDescription;
      if (data.settings.seoKeywords) {
        seoKeywords = data.settings.seoKeywords.split(',').map((k: string) => k.trim());
      }
    }
  } catch (err) {
    console.error("Failed to fetch dynamic settings for SEO metadata:", err);
  }

  return {
    title: {
      default: seoTitle,
      template: "%s | Vidyamandir Society"
    },
    description: seoDescription,
    keywords: seoKeywords,
    authors: [{ name: "Vidyamandir Society" }],
    metadataBase: new URL("https://wadia-jhota-college.edu.in"),
    alternates: {
      canonical: "/",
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
    icons: {
      icon: "/favicon.ico",
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: "website",
      url: "https://wadia-jhota-college.edu.in",
      siteName: "Vidyamandir Society College Portal"
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {/* Structured Schema.org JSON-LD for Google College SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollegeOrUniversity",
              "name": "Z.F. Wadia Women's College & N.K. Jhota College of Commerce",
              "alternateName": "Vidyamandir Society College",
              "url": "https://wadia-jhota-college.edu.in",
              "logo": "https://wadia-jhota-college.edu.in/logo.jpg",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-261-2345678",
                "contactType": "Admissions Helpdesk",
                "email": "info@vidyamandir.edu",
                "areaServed": "IN",
                "availableLanguage": ["English", "Gujarati", "Hindi"]
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Athwalines",
                "addressLocality": "Surat",
                "addressRegion": "Gujarat",
                "postalCode": "395001",
                "addressCountry": "IN"
              },
              "sameAs": [
                "https://www.facebook.com/wadiawomenscollege",
                "https://www.instagram.com/wadiawomenscollege"
              ]
            })
          }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
