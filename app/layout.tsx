import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'JobinLink — Professional mini-sites',
  description: 'Create your professional mini-site. Companies pay to unlock your CV. You earn 50% of every unlock.',
  metadataBase: new URL('https://jobinlink.com'),
  openGraph: {
    title: 'JobinLink — Professional mini-sites',
    description: 'Create your professional mini-site.',
    url: 'https://jobinlink.com',
    siteName: 'JobinLink',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
