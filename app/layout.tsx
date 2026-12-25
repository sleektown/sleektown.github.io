import type { Metadata } from 'next';
import './globals.css';
import './case-study.css';
import { Nav } from '@/components/Nav';

const title = 'Anubhav Gupta | Software Development Engineer & Backend Engineer';
const description = 'Anubhav Gupta, SDE-1 at Kimbal, builds backend systems, REST APIs, microservices and distributed applications with C#, .NET, Python and Kafka.';

export const metadata: Metadata = {
  metadataBase: new URL('https://sleektown.github.io/'),
  title: { default: title, template: '%s | Anubhav Gupta' },
  description,
  authors: [{ name: 'Anubhav Gupta', url: 'https://sleektown.github.io/' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Anubhav Gupta',
    title,
    description,
    url: '/',
    locale: 'en_IN',
  },
  twitter: { card: 'summary', title, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Nav/>{children}<footer className="footer"><div className="wrap">© {new Date().getFullYear()} Anubhav Gupta · Built for the web, with care.</div></footer></body></html>;
}
