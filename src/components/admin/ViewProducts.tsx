"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Trash2, Edit, Image as ImageIcon } from 'lucide-react';
import { BeautyProduct } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { uploadMultipleProductImages } from '@/services/fileService';

export const ViewProducts = () => {
  const [products, setProducts] = useState<BeautyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const { toast } = useToast();
  
  // Edit dialog state
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<BeautyProduct | null>(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editUsage, setEditUsage] = useState('');
  const [editExistingImages, setEditExistingImages] = useState<string[]>([]);
  const [editNewImages, setEditNewImages] = useState<{url: string, file: File}[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Delete dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<BeautyProduct | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchProducts();
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // Fetch products
      const { data: productsData, error: productsError } = await supabase
        .from('beauty_products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (productsError) throw productsError;
      
      // Fetch stats per product using exact counts
      const productsWithStats = await Promise.all(
        (productsData || []).map(async (product) => {
          // Unused codes for this product
          const { count: unusedCount, error: unusedError } = await supabase
            .from('verification_codes')
            .select('*', { count: 'exact', head: true })
            .eq('product_id', product.id)
            .eq('status', 'Active')
            .lt('validation_count', 1);

          if (unusedError) {
            console.error(`Error fetching unused count for ${product.name}:`, unusedError);
          }

          // Used codes for this product
          const { count: usedCount, error: usedError } = await supabase
            .from('verification_codes')
            .select('*', { count: 'exact', head: true })
            .eq('product_id', product.id)
            .gt('validation_count', 0);

          if (usedError) {
            console.error(`Error fetching used count for ${product.name}:`, usedError);
          }

          return {
            ...product,
            usedCodesCount: usedCount || 0,
            unusedCodesCount: unusedCount || 0
          };
        })
      );
      
      setProducts(productsWithStats);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch products: " + error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (product: BeautyProduct) => {
    setEditingProduct(product);
    setEditName(product.name);
    setEditDescription(product.description || '');
    setEditUsage(product.usage_instructions || '');
    setEditExistingImages(product.image_url || []);
    setEditNewImages([]);
    setEditDialogOpen(true);
  };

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
  
  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
      e.target.value = '';
    }
  };
  
  const handleFiles = (files: File[]) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length !== files.length) {
      toast({
        title: "Invalid File Type",
        description: "Only image files are accepted",
        variant: "destructive"
      });
    }
    
    const newPreviews = imageFiles.map(file => ({
      url: URL.createObjectURL(file),
      file
    }));
    
    setEditNewImages(prev => [...prev, ...newPreviews]);
  };
  
  const removeExistingImage = (index: number) => {
    setEditExistingImages(prev => prev.filter((_, i) => i !== index));
  };
  
  const removeNewImage = (index: number) => {
    setEditNewImages(prev => {
      const newImages = [...prev];
      URL.revokeObjectURL(newImages[index].url);
      newImages.splice(index, 1);
      return newImages;
    });
  };

  const handleSaveEdit = async () => {
    if (!editingProduct) return;
    
    if (!editName.trim() || !editDescription.trim() || !editUsage.trim()) {
      toast({
        title: "Validation Error",
        description: "All fields are required.",
        variant: "destructive"
      });
      return;
    }

    if (editExistingImages.length === 0 && editNewImages.length === 0) {
      toast({
        title: "Validation Error",
        description: "At least one product image is required.",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsSaving(true);
      
      // Upload new images first
      let newlyUploadedUrls: string[] = [];
      if (editNewImages.length > 0) {
        const filesToUpload = editNewImages.map(img => img.file);
        newlyUploadedUrls = await uploadMultipleProductImages(filesToUpload);
      }
      
      // Combine existing URLs and newly uploaded URLs
      const finalImageUrls = [...editExistingImages, ...newlyUploadedUrls];

      const { error } = await supabase
        .from('beauty_products')
        .update({
          name: editName.trim(),
          description: editDescription.trim(),
          usage_instructions: editUsage.trim(),
          image_url: finalImageUrls
        })
        .eq('id', editingProduct.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Product updated successfully.",
      });
      
      setEditDialogOpen(false);
      fetchProducts();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update product: " + error.message,
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteClick = (product: BeautyProduct) => {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;

    try {
      setIsDeleting(true);
      const { error } = await supabase
        .from('beauty_products')
        .delete()
        .eq('id', productToDelete.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Product deleted successfully.",
      });
      
      setDeleteDialogOpen(false);
      fetchProducts();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete product: " + error.message,
        variant: "destructive"
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const renderMobileCards = () => {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="font-medium text-lg flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    {product.name}
                  </div>
                </div>
                
                <div className="text-sm text-gray-500 line-clamp-2">
                  {product.description}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="flex items-center gap-1 text-gray-500">
                    <ImageIcon className="h-4 w-4" />
                    {product.image_url?.length || 0} image(s)
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-medium">
                    {product.unusedCodesCount} Unused Codes
                  </span>
                  <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full font-medium">
                    {product.usedCodesCount} Used Codes
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleEditClick(product)}
                  >
                    <Edit className="h-4 w-4 mr-1" /> Edit
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => handleDeleteClick(product)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  const renderDesktopTable = () => {
    return (
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 opacity-70" />
                  Product Name
                </div>
              </TableHead>
              <TableHead className="w-1/4">Description</TableHead>
              <TableHead>Images</TableHead>
              <TableHead>Analytics</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.length > 0 ? (
              products.map((product) => (
                <TableRow key={product.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium">
                    {product.name}
                  </TableCell>
                  <TableCell className="text-gray-500">
                    <div className="line-clamp-2" title={product.description}>
                      {product.description}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-gray-500">
                      <ImageIcon className="h-4 w-4" />
                      {product.image_url?.length || 0}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1 text-xs">
                      <span className="flex items-center justify-between bg-blue-50 text-blue-700 px-2 py-1 rounded-md">
                        <span>Unused:</span>
                        <span className="font-bold">{product.unusedCodesCount}</span>
                      </span>
                      <span className="flex items-center justify-between bg-gray-50 text-gray-600 px-2 py-1 rounded-md">
                        <span>Used:</span>
                        <span className="font-bold">{product.usedCodesCount}</span>
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditClick(product)}
                        title="Edit Product"
                      >
                        <Edit className="h-4 w-4 text-blue-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteClick(product)}
                        title="Delete Product"
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  No products found. Add some using the Add Product tab.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    );
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl md:text-3xl font-semibold text-gray-800">Manage Products</h2>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader className="py-4 md:py-6">
            <CardTitle className="text-lg md:text-xl">All Products</CardTitle>
          </CardHeader>
          <CardContent className="px-3 md:px-6 py-3 md:py-4">
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No products found. Add some using the Add Product tab.
              </div>
            ) : (
              isMobile ? renderMobileCards() : renderDesktopTable()
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Update the details for this product.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto px-2">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                disabled={isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={3}
                disabled={isSaving}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="usage">Usage Instructions</Label>
              <Textarea
                id="usage"
                value={editUsage}
                onChange={(e) => setEditUsage(e.target.value)}
                rows={3}
                disabled={isSaving}
              />
            </div>
            
            <div className="space-y-2 pt-2 border-t mt-4">
              <Label>Product Images</Label>
              
              {/* Drag and Drop Zone */}
              <div
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                  isDragging 
                    ? "border-primary bg-primary/5" 
                    : "border-gray-300 hover:border-primary"
                }`}
                onDragEnter={onDragEnter}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
              >
                <div className="flex flex-col items-center justify-center space-y-2">
                  <ImageIcon className="h-8 w-8 text-gray-400" />
                  <div className="text-center text-sm">
                    <p className="text-gray-600">
                      Drag and drop images, or
                      <label htmlFor="edit-file-upload" className="ml-1 text-green-500 hover:underline cursor-pointer">
                        browse
                        <input
                          id="edit-file-upload"
                          type="file"
                          multiple
                          accept="image/*"
                          className="sr-only"
                          onChange={handleFileChange}
                          disabled={isSaving}
                        />
                      </label>
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Image Previews */}
              {(editExistingImages.length > 0 || editNewImages.length > 0) && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <AnimatePresence>
                    {editExistingImages.map((url, index) => (
                      <motion.div 
                        key={`existing-${index}`}
                        className="relative aspect-square rounded-lg overflow-hidden group border"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <img src={url} alt={`Existing preview ${index + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute top-1 right-1 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full">Current</div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => removeExistingImage(index)}
                            disabled={isSaving}
                            className="rounded-full h-8 w-8"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                    {editNewImages.map((img, index) => (
                      <motion.div 
                        key={`new-${index}`}
                        className="relative aspect-square rounded-lg overflow-hidden group border border-green-200"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <img src={img.url} alt={`New preview ${index + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute top-1 right-1 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full">New</div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => removeNewImage(index)}
                            disabled={isSaving}
                            className="rounded-full h-8 w-8"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit} disabled={isSaving}>
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="text-red-600">Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{productToDelete?.name}</strong>? 
              This action cannot be undone and will also delete related verification codes if cascade delete is enabled.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} disabled={isDeleting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
              {isDeleting ? "Deleting..." : "Delete Product"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
