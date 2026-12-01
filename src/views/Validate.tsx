"use client";


import React, { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AnimatedModal from '@/components/AnimatedModal';
import { supabase } from '@/integrations/supabase/client';

const Validate = () => {
  const { toast } = useToast();
  const [productCode, setProductCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [productDetails, setProductDetails] = useState<{
    name: string;
    customer: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Query the verification code
      const { data: codeData, error: codeError } = await supabase
        .from('verification_codes')
        .select(`
          code,
          status,
          validation_count,
          max_validations,
          customer_name,
          products:product_id (
            name
          )
        `)
        .eq('code', productCode.trim())
        .single();
      
      if (codeError) {
        throw new Error('Invalid product code');
      }
      
      // Check if code is valid
      if (codeData.status === 'Expired' || codeData.validation_count >= codeData.max_validations) {
        setIsValid(false);
        setShowModal(true);
        return;
      }
      
      // Update validation count
      const newValidationCount = (codeData.validation_count || 0) + 1;
      const newStatus = newValidationCount >= codeData.max_validations ? 'Expired' : 'Active';
      
      const { error: updateError } = await supabase
        .from('verification_codes')
        .update({
          validation_count: newValidationCount,
          status: newStatus
        })
        .eq('code', productCode.trim());
      
      if (updateError) {
        console.error('Error updating validation count:', updateError);
      }
      
      // Set as valid and show modal with product details
      setIsValid(true);
      setProductDetails({
        name: codeData.products?.name || 'Unknown Product',
        customer: codeData.customer_name || 'Unknown Customer'
      });
      setShowModal(true);
      
    } catch (error) {
      console.error('Validation error:', error);
      setIsValid(false);
      setShowModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    if (isValid) {
      setProductCode("");
      toast({
        title: "Success",
        description: "Your product has been validated successfully.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-grow flex items-center justify-center px-4 mt-16 h-screen">
        <div className="w-full max-w-md">
          <div className="relative">
            <div className="glow-container">
              <div className="glow-effect -top-20 -left-20"></div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-8 md:p-10 rounded-xl shadow-lg border border-primary/20 z-10 relative">
              <h1 className="font-playfair text-3xl md:text-4xl text-center mb-8 font-medium">Validate Your Product</h1>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="productCode" className="block text-sm font-medium text-gray-700">
                    Enter your product code
                  </label>
                  <Input
                    id="productCode"
                    type="text"
                    value={productCode}
                    onChange={(e) => setProductCode(e.target.value)}
                    placeholder="e.g. VALID123"
                    className="w-full border-primary/20 focus:border-primary focus:ring-primary"
                    required
                  />
                </div>
                
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  className="w-full"
                >
                  <Button 
                    type="submit" 
                    className="w-full py-6 text-base font-medium transition-all duration-300"
                    disabled={isLoading || !productCode}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="inline-block h-4 w-4 rounded-full border-2 border-r-0 animate-spin"></span>
                        Validating...
                      </span>
                    ) : (
                      "Validate Code"
                    )}
                  </Button>
                </motion.div>
              </form>
              
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Can't find your product code?{" "}
                <Link href="/contact" className="text-primary font-medium hover:underline">
                  Get help
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <AnimatedModal 
        isOpen={showModal}
        onClose={closeModal}
        type={isValid ? "success" : "error"}
        title={isValid ? "Authenticity verified" : "Invalid Code"}
        message={
          isValid 
            ? `${productDetails?.name} is a genuine product.` 
            : "This code is invalid or has reached its maximum number of validations."
        }
      />

      <Footer />
    </div>
  );
};

export default Validate;
