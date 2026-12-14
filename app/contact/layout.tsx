import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Every Bean Counts',
  alternates: { canonical: '/contact' },
  description: 'Book an appointment with Every Bean Counts for accounting, bookkeeping, payroll, corporate tax, or personal tax support.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
