"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/client/login";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("clientToken");
    router.push("/client/login");
  };

  // Don't apply auth checks for login page
  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Brand */}
            <Link href="/client/dashboard" className="flex items-center space-x-2">
              <svg
                className="w-8 h-8 text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span className="text-lg sm:text-xl font-bold text-white">Client Portal</span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <Link
                href="/client/dashboard"
                className={`hover:text-blue-400 transition ${
                  pathname === "/client/dashboard" ? "text-blue-500" : "text-gray-300"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/client/products"
                className={`hover:text-blue-400 transition ${
                  pathname.startsWith("/client/products") ? "text-blue-500" : "text-gray-300"
                }`}
              >
                Products
              </Link>
              <Link
                href="/client/claims"
                className={`hover:text-blue-400 transition ${
                  pathname.startsWith("/client/claims") ? "text-blue-500" : "text-gray-300"
                }`}
              >
                Claims
              </Link>
              
              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition"
              >
                Logout
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <Link
                href="/client/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md hover:bg-gray-700 transition ${
                  pathname === "/client/dashboard" ? "text-blue-500 bg-gray-700" : "text-gray-300"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/client/products"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md hover:bg-gray-700 transition ${
                  pathname.startsWith("/client/products") ? "text-blue-500 bg-gray-700" : "text-gray-300"
                }`}
              >
                Products
              </Link>
              <Link
                href="/client/claims"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md hover:bg-gray-700 transition ${
                  pathname.startsWith("/client/claims") ? "text-blue-500 bg-gray-700" : "text-gray-300"
                }`}
              >
                Claims
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
