"use client";


import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Ingredients from '@/components/Ingredients';
import SkincareRoutine from '@/components/SkincareRoutine';
import Features from '@/components/Features';
import HowTo from '@/components/HowTo';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      {/* <Ingredients /> */}
      {/* <SkincareRoutine /> */}
      <HowTo />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
