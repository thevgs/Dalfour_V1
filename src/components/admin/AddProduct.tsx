"use client";

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Image, Upload, Trash2 } from 'lucide-react';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { uploadMultipleProductImages } from '@/services/fileService';
import { createProduct } from '@/services/productService';

interface ImagePreview {
  url: string;
  file?: File;
}

const productSchema = z.object({
  name: z.string().min(3, "Product name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  usageInstructions: z.string().min(10, "Usage instructions must be at least 10 characters"),
});

type ProductFormValues = z.infer<typeof productSchema>;

export const AddProduct = () => {
  const [images, setImages] = useState<ImagePreview[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const { toast } = useToast();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      usageInstructions: "",
    }
  });
  
  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };
  
  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      handleFiles(filesArray);
      // Clear the input for future uploads
      e.target.value = '';
    }
  };
  
  const handleFiles = (files: File[]) => {
    // Filter out non-image files
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length !== files.length) {
      toast({
        title: "Invalid File Type",
        description: "Only image files are accepted",
        variant: "destructive"
      });
    }
    
    // Create URL previews for the images
    const newPreviews = imageFiles.map(file => ({
      url: URL.createObjectURL(file),
      file
    }));
    
    setImages(prev => [...prev, ...newPreviews]);
  };
  
  const removeImage = (index: number) => {
    setImages(prev => {
      const newPreviews = [...prev];
      // Revoke the object URL to avoid memory leaks
      URL.revokeObjectURL(newPreviews[index].url);
      newPreviews.splice(index, 1);
      return newPreviews;
    });
  };
  
  const onSubmit = async (values: ProductFormValues) => {
    if (images.length === 0) {
      toast({
        title: "Missing Images",
        description: "Please upload at least one product image",
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Extract the file objects from the images array
      const imageFiles = images
        .filter(image => image.file) // Filter out images without file objects
        .map(image => image.file!); // Extract the file objects
      
      // Upload images to Supabase storage and get their public URLs
      const imageUrls = await uploadMultipleProductImages(imageFiles);
      
      // Create the product with the image URLs
      const newProduct = await createProduct({
        name: values.name.trim(),
        description: values.description.trim(),
        usage_instructions: values.usageInstructions.trim(),
        image_url: imageUrls // Store the array of image URLs
      });
      
      if (!newProduct) {
        throw new Error("Failed to create product");
      }
      
      toast({
        title: "Product Added",
        description: `${values.name} has been successfully added to your products.`,
      });
      
      // Reset the form
      form.reset();
      setImages([]);
      
    } catch (error: any) {
      toast({
        title: "Error",
        description: `Failed to add product: ${error.message}`,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold text-gray-800">Add New Beauty Product</h2>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Product Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Product Name <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            id="product-name" 
                            placeholder="Luminous Glow Serum"
                            disabled={isLoading}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Product Description <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            id="product-description"
                            rows={4}
                            placeholder="Enter product description..."
                            disabled={isLoading}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="usageInstructions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          How to Use <span className="text-red-500">*</span>
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            id="usage-instructions"
                            rows={4}
                            placeholder="Enter usage instructions..."
                            disabled={isLoading}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="space-y-2">
                    <Label>
                      Product Images <span className="text-red-500">*</span>
                    </Label>
                    
                    {/* Drag and Drop Zone */}
                    <div
                      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                        isDragging 
                          ? "border-primary bg-primary/5" 
                          : "border-gray-300 hover:border-primary"
                      }`}
                      onDragEnter={onDragEnter}
                      onDragOver={onDragOver}
                      onDragLeave={onDragLeave}
                      onDrop={onDrop}
                    >
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <Image className="h-10 w-10 text-gray-400" />
                        <div className="text-center">
                          <p className="text-gray-600">
                            Drag and drop images here, or 
                            <label htmlFor="file-upload" className="ml-1 text-green-500 hover:underline cursor-pointer">
                              browse
                              <input
                                id="file-upload"
                                name="file-upload"
                                type="file"
                                multiple
                                accept="image/*"
                                className="sr-only"
                                onChange={handleFileChange}
                                disabled={isLoading}
                              />
                            </label>
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            PNG, JPG, GIF up to 10MB
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Image Previews */}
                    {images.length > 0 && (
                      <div className="mt-4">
                        <h4 className="font-medium text-sm mb-2">Uploaded Images</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                          <AnimatePresence>
                            {images.map((image, index) => (
                              <motion.div 
                                key={index}
                                className="relative aspect-square rounded-lg overflow-hidden group border"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.2 }}
                              >
                                <img
                                  src={image.url}
                                  alt={`Product preview ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    onClick={() => removeImage(index)}
                                    disabled={isLoading}
                                    className="rounded-full h-8 w-8"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="transition-all hover:scale-105"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="inline-block h-4 w-4 rounded-full border-2 border-r-0 animate-spin"></span>
                      Adding...
                    </span>
                  ) : (
                    "Add Product"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
