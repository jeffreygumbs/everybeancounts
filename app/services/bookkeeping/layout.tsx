import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bookkeeping Services',
  alternates: { canonical: '/services/bookkeeping' },
  description: 'Organized bookkeeping, bank reconciliations, QuickBooks training, and CRA-compliant records for small businesses.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
