import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Health Spending Accounts',
  alternates: { canonical: '/services/health-spending-account' },
  description: 'Learn how Health Spending Accounts may help incorporated businesses manage eligible medical and dental expenses when properly structured.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
