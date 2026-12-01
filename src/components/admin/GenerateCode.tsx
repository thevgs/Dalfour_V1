"use client";


import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { motion } from 'framer-motion';
import { Copy, Download } from 'lucide-react';
import { BeautyProduct } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";

interface FormErrors {
  customerName?: string;
  product?: string;
}

interface ProductSelectOption {
  id: string;
  name: string;
  unusedCount?: number;
}

export const GenerateCode = () => {
  const [customerName, setCustomerName] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [generatedCodes, setGeneratedCodes] = useState<Array<{code: string, customer: string, product: string}>>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [beautyProducts, setBeautyProducts] = useState<ProductSelectOption[]>([]);
  const [generateCount, setGenerateCount] = useState<number>(1);
  const [downloadingUnused, setDownloadingUnused] = useState<boolean>(false);
  const [showCodeDialog, setShowCodeDialog] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [newCode, setNewCode] = useState<string>('');
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showDownloadConfirmDialog, setShowDownloadConfirmDialog] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [totalDownloadCount, setTotalDownloadCount] = useState(0);
  const { toast } = useToast();
  
  useEffect(() => {
    fetchBeautyProducts();
  }, []);

  const fetchBeautyProducts = async () => {
    try {
      // First fetch the products
      const { data: productsData, error: productsError } = await supabase
        .from('beauty_products')
        .select('id, name')
        .order('name');
      
      if (productsError) throw productsError;
      
      // Then fetch the counts of unused codes for each product
      const productsWithCounts = await Promise.all(
        (productsData || []).map(async (product) => {
          const { count, error: countError } = await supabase
            .from('verification_codes')
            .select('*', { count: 'exact', head: true })
            .eq('product_id', product.id)
            .eq('status', 'Active')
            .lt('validation_count', 1);

          if (countError) {
            console.error(`Error fetching count for ${product.name}:`, countError);
          }

          return {
            ...product,
            unusedCount: count || 0
          };
        })
      );
      
      setBeautyProducts(productsWithCounts);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch beauty products: " + error.message,
        variant: "destructive"
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;
    
    if (!customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
      isValid = false;
    }
    
    if (!selectedProduct) {
      newErrors.product = 'Please select a product';
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(
      () => {
        toast({
          title: "Copied!",
          description: "Code copied to clipboard",
        });
      },
      (err) => {
        console.error('Could not copy text: ', err);
      }
    );
  };
  
  const downloadUnusedCodes = async () => {
    setShowDownloadConfirmDialog(false);
    try {
      setDownloadingUnused(true);
      
      // Get exact count first to show accurate progress
      const { count: exactCount, error: countError } = await supabase
        .from('verification_codes')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'Active')
        .lt('validation_count', 1);

      if (countError) throw countError;
      
      const totalCount = exactCount || 0;
      if (totalCount === 0) {
        toast({
          title: "No codes found",
          description: "There are no unused active codes available to download.",
        });
        setDownloadingUnused(false);
        return;
      }

      setTotalDownloadCount(totalCount);
      setDownloadProgress(0);
      setShowDownloadModal(true);

      let allData: any[] = [];
      let fetchMore = true;
      let page = 0;
      const pageSize = 1000;

      while (fetchMore) {
        const from = page * pageSize;
        const to = from + pageSize - 1;

        const { data, error } = await supabase
          .from('verification_codes')
          .select('code, max_validations, validation_count, beauty_products(name)')
          .eq('status', 'Active')
          .lt('validation_count', 1)
          .range(from, to);
          
        if (error) throw error;
        
        if (data && data.length > 0) {
          allData = [...allData, ...data];
          // Calculate and update progress
          const progressPercentage = Math.min(100, Math.round((allData.length / totalCount) * 100));
          setDownloadProgress(progressPercentage);
        }

        if (!data || data.length < pageSize) {
          fetchMore = false;
        } else {
          page++;
        }
      }
      
      if (allData.length === 0) {
        toast({
          title: "No codes found",
          description: "There are no unused active codes available to download.",
        });
        return;
      }
      
      // Create CSV content
      const headers = ['No.', 'Code', 'Product', 'Max Validations'];
      const csvRows = [headers.join(',')];
      
      allData.forEach((row, index) => {
        const product_name = Array.isArray(row.beauty_products) 
          ? row.beauty_products[0]?.name 
          : row.beauty_products?.name || 'Unknown Product';
          
        // Ensure commas in product names don't break the CSV format
        const safeProductName = `"${product_name.replace(/"/g, '""')}"`;
        
        csvRows.push(`${index + 1},${row.code},${safeProductName},${row.max_validations}`);
      });
      
      const csvContent = "data:text/csv;charset=utf-8," + csvRows.join('\n');
      const encodedUri = encodeURI(csvContent);
      
      // Create a hidden link and click it to trigger the download
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `unused_codes_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "Download Started",
        description: `Downloading ${allData.length} unused codes.`,
      });
      
    } catch (error: any) {
      toast({
        title: "Download Failed",
        description: "Failed to download codes: " + error.message,
        variant: "destructive"
      });
    } finally {
      setDownloadingUnused(false);
      setTimeout(() => setShowDownloadModal(false), 1000); // Close after a brief moment to show 100%
    }
  };

  const handleGenerateClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setShowConfirmDialog(true);
    }
  };

  const executeCodeGeneration = async () => {
    setShowConfirmDialog(false);
    setIsLoading(true);
      
      try {
        const count = Math.max(1, Math.min(20000, generateCount)); // Clamp between 1 and 20000
        const selectedProductName = beautyProducts.find(p => p.id === selectedProduct)?.name || '';
        
        // Call the super fast database function to generate codes
        const { data, error } = await (supabase.rpc as any)('generate_bulk_codes', {
          p_product_id: selectedProduct,
          p_customer_name: customerName,
          p_count: count
        });
        
        if (error) throw error;
        
        const generatedCodeList: string[] = data?.generated_codes || [];
        
        toast({
          title: "Success!",
          description: `Successfully generated ${generatedCodeList.length} new codes for ${selectedProductName}.`,
        });
        
        // Show the top 5 (or less) codes in the UI just for feedback
        const previewCodes = generatedCodeList.slice(0, 5).map(c => ({
          code: c,
          customer: customerName,
          product: selectedProductName
        }));
        
        setGeneratedCodes([...previewCodes, ...generatedCodes]);
        
        // Automatically trigger a download if we generated a large batch
        if (count > 5) {
            downloadUnusedCodes();
        }
        
        // Reset form fields
        setCustomerName('');
        setSelectedProduct('');
        setGenerateCount(1);
        
      } catch (error: any) {
        toast({
          title: "Error",
          description: "Failed to generate codes: " + error.message,
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold text-gray-800">Generate Product Codes</h2>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Generate New Code</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleGenerateClick}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="customer-name">
                    Batch / Customer Name <span className="text-red-500">*</span>
                  </Label>
                  <Input 
                    id="customer-name" 
                    placeholder="Q1 Distributors"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className={errors.customerName ? "border-red-500" : ""}
                    disabled={isLoading}
                  />
                  {errors.customerName && (
                    <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="product-select">
                    Select Beauty Product <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={selectedProduct} 
                    onValueChange={setSelectedProduct}
                    disabled={isLoading}
                  >
                    <SelectTrigger 
                      id="product-select"
                      className={errors.product ? "border-red-500" : ""}
                    >
                      <SelectValue placeholder="Select a product" />
                    </SelectTrigger>
                    <SelectContent>
                      {beautyProducts.map((product) => (
                        <SelectItem key={product.id} value={product.id}>
                          {product.name} {product.unusedCount !== undefined ? `(${product.unusedCount} unused)` : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.product && (
                    <p className="text-red-500 text-sm mt-1">{errors.product}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="generate-count">
                    Number of Codes (Max 20k) <span className="text-red-500">*</span>
                  </Label>
                  <Input 
                    id="generate-count" 
                    type="number"
                    min={1}
                    max={20000}
                    value={generateCount}
                    onChange={(e) => setGenerateCount(parseInt(e.target.value) || 1)}
                    disabled={isLoading}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Large batches (&gt;5) will auto-download as a CSV.
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  type="submit" 
                  className="transition-all hover:scale-105"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="inline-block h-4 w-4 rounded-full border-2 border-r-0 animate-spin"></span>
                      Generating...
                    </span>
                  ) : (
                    `Generate ${generateCount} Code${generateCount !== 1 ? 's' : ''}`
                  )}
                </Button>

                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => setShowDownloadConfirmDialog(true)}
                  disabled={downloadingUnused}
                  className="w-full sm:w-auto flex items-center gap-2 border-primary text-primary hover:bg-primary/5"
                >
                  {downloadingUnused ? (
                    <>
                      <span className="inline-block h-4 w-4 rounded-full border-2 border-t-transparent animate-spin"></span>
                      Gathering Data...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" />
                      Download Unused Codes (CSV)
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
      
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>Recently Generated Codes</CardTitle>
        </CardHeader>
        <CardContent>
          {generatedCodes.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs uppercase bg-gray-50">
                  <tr>
                    <th className="px-6 py-3">Code</th>
                    <th className="px-6 py-3">Customer</th>
                    <th className="px-6 py-3">Product</th>
                    <th className="px-6 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {generatedCodes.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium">{item.code}</td>
                      <td className="px-6 py-4">{item.customer}</td>
                      <td className="px-6 py-4">{item.product}</td>
                      <td className="px-6 py-4">
                        <Button 
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(item.code)}
                          className="p-1 h-8 w-8"
                          title="Copy to clipboard"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No codes have been generated yet in this session.</p>
          )}
        </CardContent>
      </Card>
      
      {/* Code Display Dialog */}
      <Dialog open={showCodeDialog} onOpenChange={setShowCodeDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Generated Code</DialogTitle>
          </DialogHeader>
          <div className="p-6 flex flex-col items-center justify-center space-y-4">
            <motion.div 
              className="text-4xl font-bold text-center tracking-wider"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              {newCode}
            </motion.div>
            <Button 
              onClick={() => copyToClipboard(newCode)}
              className="flex items-center gap-2 mt-4"
            >
              <Copy className="h-4 w-4 mr-1" /> Copy Code
            </Button>
            <p className="text-sm text-gray-500 text-center">
              This code is for {customerName} and can be validated up to 3 times.
            </p>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Code Generation</DialogTitle>
          </DialogHeader>
          <div className="p-6 flex flex-col items-center justify-center space-y-4 text-center">
            <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2">
              <span className="text-2xl font-bold">{generateCount}</span>
            </div>
            <h3 className="text-xl font-semibold">Ready to Generate?</h3>
            <p className="text-gray-500">
              You are about to automatically generate <strong>{generateCount}</strong> unique verification 
              {generateCount === 1 ? ' code' : ' codes'} for the batch "{customerName}". 
            </p>
            <div className="flex gap-4 w-full mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowConfirmDialog(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={executeCodeGeneration}
              >
                Confirm & Generate
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Download Confirmation Dialog */}
      <Dialog open={showDownloadConfirmDialog} onOpenChange={setShowDownloadConfirmDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Download</DialogTitle>
          </DialogHeader>
          <div className="p-6 flex flex-col items-center justify-center space-y-4 text-center">
            <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2">
              <Download className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold">Download Unused Codes?</h3>
            <p className="text-gray-500">
              Are you sure you want to download all unused active verification codes? This may take a moment for large batches.
            </p>
            <div className="flex gap-4 w-full mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowDownloadConfirmDialog(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={downloadUnusedCodes}
              >
                Confirm Download
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Download Codes Progress Dialog */}
      <Dialog 
        open={showDownloadModal} 
        onOpenChange={(open) => {
          if (!open && !downloadingUnused) setShowDownloadModal(false);
        }}
      >
        <DialogContent 
          className="sm:max-w-md" 
          onPointerDownOutside={(e) => {
            if (downloadingUnused) e.preventDefault();
          }}
          onEscapeKeyDown={(e) => {
            if (downloadingUnused) e.preventDefault();
          }}
        >
          <DialogHeader>
            <DialogTitle>Downloading Codes</DialogTitle>
          </DialogHeader>
          <div className="p-6 flex flex-col space-y-4">
            <p className="text-gray-500 text-sm text-center">
              Gathering {totalDownloadCount.toLocaleString()} unused codes... Please do not close this window.
            </p>
            <div className="w-full space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-500 font-medium px-1">
                <span>Progress</span>
                <span>{downloadProgress}%</span>
              </div>
              <Progress value={downloadProgress} className="h-2 w-full" />
            </div>
            
            {downloadProgress === 100 && (
              <p className="text-sm text-green-600 font-medium text-center mt-2">
                Download complete! Preparing CSV file...
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
