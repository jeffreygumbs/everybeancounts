import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Personal Tax Checklist',
  alternates: { canonical: '/resources/personal-tax-checklist' },
  description: 'A practical personal tax checklist covering slips, deductions, credits, business income, rental income, and employment expenses.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
