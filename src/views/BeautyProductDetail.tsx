"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import { getProductById } from '@/services/productService';
import { BeautyProduct } from '@/lib/types';
import { useToast } from '@/components/ui/use-toast';

const BeautyProductDetail: React.FC = () => {
  const [product, setProduct] = useState<BeautyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'description' | 'usage'>('description');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const params = useParams();
  const id = params?.id as string | undefined;
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        toast({ title: 'Error', description: 'Product ID is missing', variant: 'destructive' });
        router.push('/beauty-products');
        return;
      }
      setLoading(true);
      try {
        const productData = await getProductById(id);
        if (productData) {
          setProduct(productData);
        } else {
          toast({ title: 'Product not found', description: 'The requested product could not be found', variant: 'destructive' });
          router.push('/beauty-products');
        }
      } catch (error) {
        toast({ title: 'Error', description: 'Failed to load product details. Please try again later.', variant: 'destructive' });
        router.push('/beauty-products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, router, toast]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;
  }
  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Product not found</div>;
  }

  const images = product.image_url && product.image_url.length > 0 ? product.image_url : ['/placeholder.svg'];

  return (
    <div className="w-full min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50 overflow-x-hidden">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md">
        <Header />
      </div>
      <main className="flex-grow mt-20 pt-8 pb-12 px-2 sm:px-6 lg:px-8">
        <div className="max-w-7xl px-3 sm:px-1 w-full mx-auto">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 p-2 text-blue-900 hover:bg-gray-100 rounded"
            aria-label="Go back"
          >
            <ArrowLeft className='h-4 w-4' /> Back
          </button>
          {/* Top Section */}
          <div className="text-center mb-16">
            <div className="relative inline-block mb-12 w-full max-w-xs sm:max-w-md md:max-w-lg">
              {/* Enhanced glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#032c53]/20 via-pink-100/30 to-[#032c53]/20 rounded-full blur-3xl transform scale-150 -z-10 animate-pulse" />
              <div className="p-4 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <motion.img
                  key={activeImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={images[activeImageIndex]}
                  alt={`${product.name} - Image ${activeImageIndex + 1}`}
                  className="w-full h-72 sm:h-80 object-cover rounded-xl mx-auto"
                />
              </div>
            </div>
            {/* Image Thumbnails */}
            {images.length > 1 && (
              <div className="flex justify-center gap-4 mb-8 flex-wrap">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${activeImageIndex === index ? 'border-[#032c53] scale-110' : 'border-transparent hover:border-gray-200'}`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-2xl sm:text-5xl font-bold text-[#032c53] mb-6"
            >
              {product.name}
            </motion.h1>
            <div className="w-20 sm:w-24 h-1 bg-[#032c53] mx-auto mb-8 rounded-full" />
          </div>
          {/* Tabbed Content Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300">
            {/* Tab Headers */}
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setActiveTab('description')}
                className={`flex-1 py-4 sm:py-6 px-4 sm:px-8 text-base font-medium transition-all duration-300 ${activeTab === 'description' ? 'text-[#032c53] border-b-2 border-[#032c53] bg-gray-50/50' : 'text-gray-500 hover:text-[#032c53] hover:bg-gray-50/30'}`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('usage')}
                className={`flex-1 py-4 sm:py-6 px-4 sm:px-8 text-base font-medium transition-all duration-300 ${activeTab === 'usage' ? 'text-[#032c53] border-b-2 border-[#032c53] bg-gray-50/50' : 'text-gray-500 hover:text-[#032c53] hover:bg-gray-50/30'}`}
              >
                How to Use
              </button>
            </div>
            {/* Tab Content */}
            <div className="p-4 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="space-y-6"
                >
                  {activeTab === 'description' ? (
                    <div className="prose prose-lg max-w-none">
                      {product.description.split('\n').map((paragraph, index) => (
                        <motion.p 
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="text-gray-600 leading-relaxed"
                        >
                          {paragraph.trim()}
                        </motion.p>
                      ))}
                    </div>
                  ) : (
                    <div className="prose prose-lg max-w-none">
                      {product.usage_instructions.split('\n').map((step, index) => (
                        <motion.p
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="text-gray-600 leading-relaxed"
                        >
                          {step.trim()}
                        </motion.p>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BeautyProductDetail;
