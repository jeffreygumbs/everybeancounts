import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting Services',
  alternates: { canonical: '/services' },
  description: 'Explore bookkeeping, payroll, corporate tax, personal tax, incorporation, accounting, and health spending account services for Edmonton small businesses.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
