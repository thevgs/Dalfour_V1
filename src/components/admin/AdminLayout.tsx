"use client";

import React, { useState } from 'react';
import { Eye, Plus, Code, Menu, X, Package, Home, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface AdminLayoutProps {
  children: React.ReactNode;
  currentPage: 'view-codes' | 'view-products' | 'add-product' | 'generate-code' | 'manage-blogs';
  setCurrentPage: (page: 'view-codes' | 'view-products' | 'add-product' | 'generate-code' | 'manage-blogs') => void;
}

export const AdminLayout = ({
  children,
  currentPage,
  setCurrentPage,
}: AdminLayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const navItems = [
    {
      id: 'view-codes',
      label: 'View Codes',
      icon: <Eye className="h-5 w-5" />,
    },
    {
      id: 'view-products',
      label: 'View Products',
      icon: <Package className="h-5 w-5" />,
    },
    {
      id: 'add-product',
      label: 'Add Product',
      icon: <Plus className="h-5 w-5" />,
    },
    {
      id: 'generate-code',
      label: 'Generate Code',
      icon: <Code className="h-5 w-5" />,
    },
    {
      id: 'manage-blogs',
      label: 'Manage Blogs',
      icon: <FileText className="h-5 w-5" />,
    },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="flex h-screen flex-col md:flex-row bg-gray-100">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:block">
        <div className="p-6 flex flex-col h-full">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
          </div>
          <nav className="space-y-1 flex-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                  currentPage === item.id
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                onClick={() => setCurrentPage(item.id as any)}
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className="mt-auto border-t pt-4">
            <button
              onClick={() => router.push('/')}
              className="w-full flex items-center px-4 py-3 rounded-lg text-left text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <Home className="h-5 w-5 mr-3" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header with Hamburger Menu */}
      <div className="md:hidden sticky top-0 z-30 bg-white shadow-sm">
        <div className="flex justify-between items-center p-4">
          <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleMobileMenu} 
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div 
        className={`fixed top-16 bottom-0 left-0 w-64 bg-white shadow-lg z-20 transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`w-full flex items-center px-4 py-3 rounded-lg text-left ${
                currentPage === item.id
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              onClick={() => {
                setCurrentPage(item.id as any);
                setMobileMenuOpen(false);
              }}
            >
              <span className="mr-3">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          <div className="mt-4 pt-4 border-t">
            <button
              onClick={() => {
                router.push('/');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center px-4 py-3 rounded-lg text-left text-gray-600 hover:bg-gray-100"
            >
              <Home className="h-5 w-5 mr-3" />
              <span>Back to Home</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navbar - only on desktop */}
        <header className="bg-white shadow-sm z-10 hidden md:block">
          <div className="px-6 py-4">
            <h1 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h1>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50 pt-4">
          {children}
        </main>
      </div>
    </div>
  );
};
