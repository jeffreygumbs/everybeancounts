import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Payroll Services',
  alternates: { canonical: '/services/payroll' },
  description: 'Reliable payroll processing, CRA payroll account setup, T4/T5 preparation, ROE support, and remittance management.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
