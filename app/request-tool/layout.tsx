import type { Metadata } from 'next';

// page.tsx is a Client Component, so metadata lives here.
export const metadata: Metadata = {
  title: 'Request a New Tool',
  description:
    'Suggest a free online tool you want built. Tell us what you need and we will add it to the QuickUtils roadmap.',
  alternates: { canonical: '/request-tool' },
};

export default function RequestToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
