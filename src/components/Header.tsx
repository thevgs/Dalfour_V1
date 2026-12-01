"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const { isAdmin, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 top-0 bg-white bg-opacity-90 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/">
          <img className='md:ml-16 h-12 md:h-18 w-26' src="/st.dalfour-logo.png" alt="St. Dalfour logo" />
        </Link>

        <button
          className="md:hidden text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <nav className="hidden md:block">
          <ul className="flex items-center space-x-6">
            <li>
              <Link href="/" className="text-gray-600 hover:text-primary transition-colors text-lg">
                Home
              </Link>
            </li>
            <li>
              <Link href="/beauty-products" className="text-gray-600 hover:text-primary transition-colors text-lg">
                Products
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-gray-600 hover:text-primary transition-colors text-lg">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-600 hover:text-primary transition-colors text-lg">
                Contact
              </Link>
            </li>
            <li>
              <Button variant="default" asChild>
                <Link href="/validate" className="text-lg">
                  Validate
                </Link>
              </Button>
            </li>
            {isAdmin ? (
              <>
                <li>
                  <Link
                    href="/admin"
                    className="text-gray-600 hover:text-primary transition-colors text-lg"
                  >
                    Admin
                  </Link>
                </li>
                <li>
                  <Button
                    className="text-lg"
                    variant="outline"
                    onClick={signOut}
                  >
                    Sign Out
                  </Button>
                </li>
              </>
            ) : null}
          </ul>
        </nav>

        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-md py-4 md:hidden">
            <ul className="flex flex-col space-y-3 px-4">
              <li>
                <Link
                  href="/"
                  className="block text-gray-600 hover:text-primary transition-colors text-lg py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/beauty-products"
                  className="block text-gray-600 hover:text-primary transition-colors text-lg py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="block text-gray-600 hover:text-primary transition-colors text-lg py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="block text-gray-600 hover:text-primary transition-colors text-lg py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Button
                  variant="default"
                  className="w-full justify-center"
                  asChild
                >
                  <Link href="/validate" onClick={() => setMobileMenuOpen(false)}>
                    Validate
                  </Link>
                </Button>
              </li>
              {isAdmin ? (
                <>
                  <li>
                    <Link
                      href="/admin"
                      className="block text-gray-600 hover:text-primary transition-colors text-sm py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Admin
                    </Link>
                  </li>
                  <li>
                    <Button
                      className="text-sm w-full justify-center"
                      variant="outline"
                      onClick={() => {
                        signOut();
                        setMobileMenuOpen(false);
                      }}
                    >
                      Sign Out
                    </Button>
                  </li>
                </>
              ) : null}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
