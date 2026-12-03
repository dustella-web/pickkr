import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@/components/google-analytics';
import { PUBLIC_LOCALES, isPublicLocale } from '@/lib/i18n/messages';
import { getAdSenseScriptClientId } from '@/lib/seo/adsense';
import { getGoogleAnalyticsId } from '@/lib/seo/analytics';

const IMAGE_CDN_ORIGINS = [
  'https://static.lottedfs.com',
  'https://missha.com',
  'https://cdn.daisomall.co.kr',
  'https://images.unsplash.com',
] as const;

export function generateStaticParams() {
  return PUBLIC_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isPublicLocale(locale)) {
    notFound();
  }

  const adsenseId = getAdSenseScriptClientId();
  const gaId = getGoogleAnalyticsId();

  return (
    <html lang={locale}>
      <head>
        {IMAGE_CDN_ORIGINS.map((origin) => (
          <link key={origin} rel="preconnect" href={origin} crossOrigin="anonymous" />
        ))}
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen antialiased">
        {children}
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <Analytics />
      </body>
    </html>
  );
}
