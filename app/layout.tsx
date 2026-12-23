import type { Metadata } from 'next';
import './style.css';
import { Header, Footer } from './ui';

export const metadata: Metadata = {
  title: { default: 'remax tech — Workforce capacity, connected', template: '%s | remax tech' },
  description: 'A business-to-business technology workforce marketplace concept connecting available provider capacity with project demand through controlled discovery and structured engagement.',
  openGraph: { title: 'remax tech — Workforce capacity, connected', description: 'Turn bench capacity into business opportunity.', type: 'website' },
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>; }
