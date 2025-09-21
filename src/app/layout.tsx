import "./globals.css";
import Link from "next/link";
import React from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {/* Navbar */}
        <nav className="bg-red-800 text-white px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">📚 Lab Book Store</h1>
          <div className="space-x-6">
            <Link href="/" className="hover:text-gray-200">
              Home
            </Link>
            <Link href="/about" className="hover:text-gray-200">
              About
            </Link>
            <Link href="/contact" className="hover:text-gray-200">
              Contact
            </Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-red-700 text-pink-200 text-center py-4">
          <p>© {new Date().getFullYear()} Lab Book Store. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
