"use client";


import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ViewCodes } from '@/components/admin/ViewCodes';
import { ViewProducts } from '@/components/admin/ViewProducts';
import { AddProduct } from '@/components/admin/AddProduct';
import { GenerateCode } from '@/components/admin/GenerateCode';
import { ManageBlogs } from '@/components/admin/ManageBlogs';

const Admin = () => {
  const [currentPage, setCurrentPage] = useState<'view-codes' | 'view-products' | 'add-product' | 'generate-code' | 'manage-blogs'>('view-codes');
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Add a small animation effect when switching between pages
  const handlePageChange = (newPage: 'view-codes' | 'view-products' | 'add-product' | 'generate-code' | 'manage-blogs') => {
    if (currentPage === newPage) return;
    
    setIsTransitioning(true);
    // Short delay to allow exit animation
    setTimeout(() => {
      setCurrentPage(newPage);
      setIsTransitioning(false);
    }, 150);
  };

  // Render the appropriate content based on the current page
  const renderContent = () => {
    const contentClass = isTransitioning 
      ? "opacity-0 transition-opacity duration-150" 
      : "opacity-100 transition-opacity duration-300";
      
    switch (currentPage) {
      case 'view-codes':
        return <div className={contentClass}><ViewCodes /></div>;
      case 'view-products':
        return <div className={contentClass}><ViewProducts /></div>;
      case 'add-product':
        return <div className={contentClass}><AddProduct /></div>;
      case 'generate-code':
        return <div className={contentClass}><GenerateCode /></div>;
      case 'manage-blogs':
        return <div className={contentClass}><ManageBlogs /></div>;
      default:
        return <div className={contentClass}><ViewCodes /></div>;
    }
  };

  return (
    <AdminLayout 
      currentPage={currentPage} 
      setCurrentPage={handlePageChange}
    >
      {renderContent()}
    </AdminLayout>
  );
};

export default Admin;
