"use client";


import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { getAllProducts } from '@/services/productService';
import { BeautyProduct } from '@/lib/types';
import Header from '@/components/Header';
import { useToast } from "@/components/ui/use-toast";
import { Sparkles, Star, ArrowRight, Heart, Shield, Award, Zap, Crown } from 'lucide-react';

const BeautyProducts: React.FC = () => {
  const [products, setProducts] = useState<BeautyProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        toast({
          title: "Error",
          description: "Failed to load products. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [toast]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading premium products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
     <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md">
        <Header />
      </div>
      
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12 mt-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-bold text-[#032c53] mb-4"
          >
            Our Beauty Products
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.2 } }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Explore our premium collection of skincare products designed for radiant, healthy skin.
          </motion.p>
          <div className="w-24 h-1 bg-[#032c53] mx-auto mt-6"></div>
        </div>
        
        
        {/* Products Grid */}
        {products.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="glass-card rounded-2xl p-12 max-w-md mx-auto">
              <Sparkles className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">No Products Available</h3>
              <p className="text-muted-foreground">Check back soon for our premium collection.</p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={item}>
                <Link href={`/beauty-product/${product.id}`} className="block h-full group">
                  <Card className="card-premium h-full overflow-hidden">
                    <div className="relative aspect-square overflow-hidden">
                      <img 
                        src={product.image_url[0] || 'https://i.pinimg.com/736x/93/fc/f5/93fcf57056e7f60e637dce8752a4874b.jpg'} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                      
                      {/* Modern View Button */}
                      {/* <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <motion.div 
                          whileHover={{ scale: 1.05 }}
                          className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-white/95 to-white/85 backdrop-blur-xl border border-primary/20 text-sm font-semibold text-primary shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          <Zap className="w-4 h-4 group-hover:animate-pulse" />
                          View Details
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </motion.div>
                      </div> */}
                    </div>
                    
                    <CardContent className="p-6">
                      <h3 className="text-card-title text-primary mb-3 group-hover:text-blue-900 transition-colors duration-300">
                        {product.name}
                      </h3>
                      
                      {/* <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                        {product.description}
                      </p> */}
                      
                      {/* <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              <Star className="w-4 h-4 text-accent fill-current hover:scale-110 transition-transform duration-200" />
                            </motion.div>
                          ))}
                        </div>
                        <motion.div 
                          whileHover={{ scale: 1.05 }}
                          className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium"
                        >
                          <Shield className="w-3 h-3" />
                          Verified
                        </motion.div>
                      </div> */}
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-20"
        >
          <div className="glass-card rounded-2xl p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-primary mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-muted-foreground mb-6">
              Contact us for personalized recommendations or to verify a product you already own.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-premium"
              >
                Contact Us
              </Link>
              <Link
                href="/validate"
                className="px-8 py-4 rounded-xl border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all duration-300 hover:scale-105"
              >
                Verify Product
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BeautyProducts;
