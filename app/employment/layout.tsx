import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Employment Opportunities',
  alternates: { canonical: '/employment' },
  description: 'Explore bookkeeping and accounting career opportunities with Every Bean Counts in Edmonton.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
