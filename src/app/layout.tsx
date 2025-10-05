import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Shop | Next.js 15 E-Commerce",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
            <h1 className="text-xl font-bold">MyShop</h1>
            <ul className="flex gap-6 text-sm font-medium">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/products" className="hover:underline">Products</Link></li>
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              <li><Link href="/print" className="hover:underline">Cart / Print</Link></li>
            </ul>
          </nav>
        </header>

        {/* Page Content */}
        <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>

        {/* Footer */}
        <footer className="text-center py-6 text-gray-600 border-t mt-12">
          © {new Date().getFullYear()} MyShop — All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
