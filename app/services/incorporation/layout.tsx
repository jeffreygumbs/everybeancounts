import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Incorporation Services',
  alternates: { canonical: '/services/incorporation' },
  description: 'Business incorporation and registration guidance for Alberta entrepreneurs starting a new company.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
