import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accounting Services',
  alternates: { canonical: '/services/accounting' },
  description: 'Professional accounting systems, process improvement, reporting, and advisory support for small businesses in Edmonton.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
