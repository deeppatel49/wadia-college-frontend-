import './globals.css';
import { SITE_URL } from './siteRoutes';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
    template: '%s | Z.F. Wadia College',
  },
  description:
    "Vidyamandir Society's Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts, Surat. Explore academics, student resources, campus life, institutional information, and notices.",
  openGraph: {
    title: "Z.F. Wadia Women's College & N.K. Jhota College of Commerce and Arts",
    description: 'A Vidyamandir Society institution with a legacy of female education and emancipation.',
    type: 'website',
    locale: 'en_IN',
    siteName: "Z.F. Wadia Women's College",
  },
  twitter: {
    card: 'summary_large_image',
    site: '@zfwadiacollege',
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
        email: 'office@zfwadiacollege.ac.in',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Surat',
          addressRegion: 'Gujarat',
          addressCountry: 'IN',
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
