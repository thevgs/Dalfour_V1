"use client";

import React from 'react';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Hero: React.FC = () => {
  return (
    <section
      style={{ backgroundImage: "url('/hero-image.jpg')" }}
      className={`relative h-[60vh] md:min-h-screen flex items-center justify-center glow-container pt-16 
             bg-gradient-to-b from-white to-primary/10  
             bg-cover bg-top bg-no-repeat`}
    >
      <div className="absolute inset-0 bg-black/60 z-0" />

      <div className="container relative z-10 flex items-center justify-center mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="w-full space-y-6 text-center text-white">
            <ScrollReveal delay={200}>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold leading-tight tracking-tighter">
                <span>ST. DALFOUR CREAM</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <div className="flex flex-col items-center sm:flex-row gap-4 justify-center">
                <Link
                  href="/validate"
                  className="inline-flex w-fit items-center justify-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/20 hover:border"
                >
                  VERIFY PRODUCT
                  <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
