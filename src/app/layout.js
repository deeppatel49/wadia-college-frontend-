import './globals.css';
import { SITE_URL } from './siteRoutes';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
    template: '%s | Z.F. Wadia College',
  },
  description:
    "Explore courses, admission information, student resources, and campus life at Vidyamandir Society's Z.F. Wadia Women's College & N.K. Jhota College, Surat, Gujarat.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
    description: 'A Vidyamandir Society institution with a legacy of female education and emancipation.',
    type: 'website',
    locale: 'en_IN',
    siteName: "Z.F. Wadia Women's College",
    images: [{ url: '/assets/hero-facade.jpg', alt: 'Z.F. Wadia College campus in Surat' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@zfwadiacollege',
    images: ['/assets/hero-facade.jpg'],
  },
  icons: {
    icon: '/assets/vidyamandir-society-logo.png',
    shortcut: '/assets/vidyamandir-society-logo.png',
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${SITE_URL}/#college`,
        name: "Vidyamandir Society's Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
        alternateName: ['Z.F. Wadia Women’s College', 'N.K. Jhota College of Commerce and Arts'],
        url: SITE_URL,
        email: 'wadiacollegesurat@gmail.com',
        telephone: '+91-261-2478061',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/vidyamandir-society-logo.png`,
        },
        image: `${SITE_URL}/assets/hero-facade.jpg`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Athwalines, Jawaharlal Nehru Marg',
          addressLocality: 'Surat',
          addressRegion: 'Gujarat',
          postalCode: '395001',
          addressCountry: 'IN',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-261-2478061',
          email: 'wadiacollegesurat@gmail.com',
          contactType: 'admissions and general enquiries',
        },
        parentOrganization: {
          '@type': 'Organization',
          name: 'Vidyamandir Society',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: "Z.F. Wadia Women's College",
        url: SITE_URL,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#college` },
      },
    ],
  };

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        {children}
      </body>
    </html>
  );
}
