import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bookkeeping Checklist',
  alternates: { canonical: '/resources/bookkeeping-checklist' },
  description: 'A practical checklist of the documents and records needed to complete small business bookkeeping accurately.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
