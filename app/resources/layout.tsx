import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting Resources and Checklists',
  alternates: { canonical: '/resources' },
  description: 'Download practical bookkeeping, corporate tax, and personal tax checklists plus trusted Canadian small business resources.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
