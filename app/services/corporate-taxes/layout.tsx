import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Corporate Taxes and Financial Statements',
  alternates: { canonical: '/services/corporate-taxes' },
  description: 'Corporate tax returns, tax planning, GST returns, and Compilation Engagement Report preparation for Alberta businesses.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
