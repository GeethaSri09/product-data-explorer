import './globals.css';
import Link from 'next/link';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Header */}
        <header className="border-b">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            <Link href="/" className="text-lg font-bold">
              Product Data Explorer
            </Link>

            <nav className="space-x-4">
              <Link
                href="/about"
                className="text-blue-600 hover:underline"
              >
                About
              </Link>
            </nav>
          </div>
        </header>

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500 py-6">
          © 2026 Product Data Explorer
        </footer>
      </body>
    </html>
  );
}
