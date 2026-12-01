"use client";


import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-foreground text-white py-4 md:py-8">
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-center">
        <p className="text-white/60 text-xs md:text-sm py-1 md:mb-0 text-center">
          © {new Date().getFullYear()} St Dalfour. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
