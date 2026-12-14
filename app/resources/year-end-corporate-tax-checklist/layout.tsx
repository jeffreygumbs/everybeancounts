import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Year-End Corporate Tax Checklist',
  alternates: { canonical: '/resources/year-end-corporate-tax-checklist' },
  description: 'A practical checklist of records needed for corporate financial statements and tax return preparation.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
