import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Our Edmonton Accounting Firm',
  alternates: { canonical: '/about' },
  description: "Learn about Every Bean Counts, founder Sunni Stephan, and the firm's careful, personalized approach to small business accounting in Edmonton.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
