import '@/admin/styles/theme.scss';

export const metadata = {
  title: 'Techput Solutions LTD — E-Commerce Admin Dashboard',
  description:
    'Admin dashboard for managing Techput Solutions LTD products, categories, orders, customers, and store settings.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className="bg-light min-vh-100">{children}</body>
    </html>
  );
}
