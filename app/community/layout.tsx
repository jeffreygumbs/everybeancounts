import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Community and Environmental Initiatives',
  alternates: { canonical: '/community' },
  description: 'Learn how Every Bean Counts supports environmental responsibility and community organizations.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
