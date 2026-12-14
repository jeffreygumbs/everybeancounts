import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Personal Tax Services',
  alternates: { canonical: '/services/personal-taxes' },
  description: 'Careful personal tax return preparation, including business, rental, capital gains, and pension-splitting schedules.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
