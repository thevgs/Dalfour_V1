"use client";


import React, { useCallback, useEffect, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import ScrollReveal from './ScrollReveal';
import { Star } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  rating: number;
  image?: string;
}

const testimonials: TestimonialProps[] = [
  {
    quote: "I've tried countless serums, but this one truly delivered visible results within days. My skin looks brighter and feels so much smoother.",
    author: "Sarah Johnson",
    role: "Beauty Influencer",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop"
  },
  {
    quote: "As someone with sensitive skin, I'm always careful about new products. But Glow's formula is so gentle yet effective. It's now a permanent part of my routine.",
    author: "Michael Chen",
    role: "Skincare Enthusiast",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop"
  },
  {
    quote: "The hydration this provides is unmatched. My dry patches are gone and my makeup applies so much more smoothly now.",
    author: "Aisha Williams",
    role: "Makeup Artist",
    rating: 4,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=120&auto=format&fit=crop"
  },
  {
    quote: "I was skeptical about the anti-aging claims, but after consistent use for a month, the fine lines around my eyes are noticeably reduced!",
    author: "Robert Garcia",
    role: "Customer",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop"
  }
];

const TestimonialCard: React.FC<TestimonialProps> = ({ quote, author, role, rating, image }) => {
  return (
    <div className="bg-primary/5 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} 
          />
        ))}
      </div>
      <p className="text-foreground/80 mb-6 flex-grow">"{quote}"</p>
      <div className="flex items-center mt-auto pt-4 border-t border-gray-100">
        {image && (
          <img 
            src={image} 
            alt={author} 
            className="w-10 h-10 rounded-full mr-4 object-cover"
          />
        )}
        <div>
          <h4 className="font-medium">{author}</h4>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => {
  const isMobile = useIsMobile();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    // Determine how many slides to show based on screen width
    if (window.innerWidth < 640) {
      setSlidesToShow(1);
    } else if (window.innerWidth < 1024) {
      setSlidesToShow(2);
    } else {
      setSlidesToShow(3);
    }

    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => 
      prev === testimonials.length - slidesToShow ? 0 : prev + 1
    );
  }, [slidesToShow]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => 
      prev === 0 ? testimonials.length - slidesToShow : prev - 1
    );
  }, [slidesToShow]);

  useEffect(() => {
    const autoplay = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(autoplay);
  }, [nextSlide]);

  // Create visible testimonials
  const visibleTestimonials = testimonials.slice(
    currentSlide,
    currentSlide + slidesToShow
  );

  // If we don't have enough testimonials to fill the slider, wrap around
  if (visibleTestimonials.length < slidesToShow) {
    const remaining = slidesToShow - visibleTestimonials.length;
    visibleTestimonials.push(...testimonials.slice(0, remaining));
  }

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-b from-skincare-mint/30 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal>
            <span className="text-sm font-medium text-primary-foreground bg-primary/80 py-1 px-3 rounded-full">
              Testimonials
            </span>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
              What Our Customers Say
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied customers who have transformed their skincare routine with our products.
            </p>
          </ScrollReveal>
        </div>

        <div className="testimonial-carousel">
          <div className="relative">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(0)` }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
                  {visibleTestimonials.map((testimonial, index) => (
                    <ScrollReveal key={index} delay={index * 100}>
                      <TestimonialCard {...testimonial} />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-8 gap-2">
              {testimonials.slice(0, testimonials.length - slidesToShow + 1).map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-gray-300' : 'bg-primary'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
