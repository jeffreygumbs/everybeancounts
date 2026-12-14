import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Testimonials',
  alternates: { canonical: '/testimonials' },
  description: 'Read feedback from small business clients who trust Every Bean Counts for bookkeeping, tax, and accounting support.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
