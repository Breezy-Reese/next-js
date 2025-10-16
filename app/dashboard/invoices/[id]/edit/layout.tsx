import { Suspense } from 'react';

export const experimental_ppr = false;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>;
}
