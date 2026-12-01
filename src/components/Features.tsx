"use client";


import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Leaf, Droplets, Shield, Heart } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => {
  return (
    <ScrollReveal delay={delay}>
      <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
        <div className="h-12 w-12 bg-skincare-mint flex items-center justify-center rounded-xl mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </ScrollReveal>
  );
};

const Features: React.FC = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-gradient-to-b from-white to-primary/5">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal>
            <span className="text-sm font-medium text-primary-foreground bg-primary/80 py-1 px-3 rounded-full">
              Why Choose Us
            </span>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              Crafted for Your Skin
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our products are developed by dermatologists and skincare experts to ensure the highest quality and most effective formulas.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <FeatureCard 
            icon={<Leaf className="h-6 w-6 text-primary" />} // All icons use text-primary
            title="All Natural"
            description="Made from 100% natural ingredients sourced sustainably from around the world."
            delay={100}
          />
          <FeatureCard 
            icon={<Shield className="h-6 w-6 text-blue-500" />}
            title="Dermatologist Tested"
            description="Clinically proven to be gentle and effective for all skin types."
            delay={200}
          />
          <FeatureCard 
            icon={<Droplets className="h-6 w-6 text-cyan-500" />}
            title="Deep Hydration"
            description="Provides up to 72 hours of moisture with our innovative hydro-lock technology."
            delay={300}
          />
          <FeatureCard 
            icon={<Heart className="h-6 w-6 text-rose-500" />}
            title="Cruelty Free"
            description="Never tested on animals and made with ethical practices throughout."
            delay={400}
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
