"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search, Calendar, Package, User, Copy, ShieldAlert, CheckCircle2, SwitchCamera, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

interface CodeData {
  id: string;
  code: string;
  customer_name: string;
  beauty_product: {
    name: string;
  };
  status: 'Active' | 'Expired';
  validation_count: number;
  max_validations: number;
  created_at: string;
}

export const ViewCodes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchedCode, setSearchedCode] = useState<CodeData | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim() || searchQuery.length < 5) {
      toast({
        title: "Invalid Search",
        description: "Please enter a valid code (at least 5 characters) to search.",
        variant: "destructive"
      });
      return;
    }

    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const { data, error } = await supabase
        .from('verification_codes')
        .select(`
          id,
          code,
          customer_name,
          status,
          validation_count,
          max_validations,
          created_at,
          beauty_product:product_id (
            name
          )
        `)
        .eq('code', searchQuery.trim().toUpperCase())
        .single();
        
      if (error) {
        if (error.code === 'PGRST116') {
          // No rows returned
          setSearchedCode(null);
        } else {
          throw error;
        }
      } else {
        // We have to cast here because of the one-to-many relationship return type from Supabase
        const formattedData: CodeData = {
          ...data,
          beauty_product: Array.isArray(data.beauty_product) 
            ? data.beauty_product[0] 
            : data.beauty_product
        } as CodeData;
        
        setSearchedCode(formattedData);
      }
    } catch (error: any) {
      toast({
        title: "Search Error",
        description: "Failed to search for code: " + error.message,
        variant: "destructive"
      });
      setSearchedCode(null);
    } finally {
      setIsSearching(false);
    }
  };

  const toggleCodeStatus = async () => {
    if (!searchedCode) return;
    
    const newStatus = searchedCode.status === 'Active' ? 'Expired' : 'Active';
    setIsTogglingStatus(true);
    
    try {
      const { error } = await supabase
        .from('verification_codes')
        .update({ status: newStatus })
        .eq('id', searchedCode.id);
        
      if (error) throw error;
      
      setSearchedCode({
        ...searchedCode,
        status: newStatus
      });
      
      toast({
        title: "Status Updated",
        description: `Code is now ${newStatus}`,
      });
      
    } catch (error: any) {
      toast({
        title: "Update Failed",
        description: "Could not change code status: " + error.message,
        variant: "destructive"
      });
    } finally {
      setIsTogglingStatus(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Code copied to clipboard",
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col space-y-2">
        <h2 className="text-3xl font-semibold text-gray-800">Code Audit</h2>
        <p className="text-gray-500">Look up any product verification code to check its status or manually disable it.</p>
      </div>
      
      <Card className="border-t-4 border-t-primary shadow-md">
        <CardHeader>
          <CardTitle>Search Code Database</CardTitle>
          <CardDescription>Enter an exact 8-character verification code to look up its history.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Enter verification code (e.g. A1B2C3D4)"
                className="pl-10 text-lg uppercase font-mono tracking-widest"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value.toUpperCase())}
                disabled={isSearching}
                maxLength={10}
              />
            </div>
            <Button type="submit" size="lg" disabled={isSearching || !searchQuery.trim()}>
              {isSearching ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Audit Code'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <AnimatePresence mode="wait">
        {hasSearched && !isSearching && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {searchedCode ? (
              <Card className="overflow-hidden border-gray-200 shadow-md">
                <div className={`h-2 ${searchedCode.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <CardHeader className="bg-gray-50/50 pb-4 border-b">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-2xl font-mono tracking-widest">
                        {searchedCode.code}
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyToClipboard(searchedCode.code)}>
                          <Copy className="h-3 w-3" />
                        </Button>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <Calendar className="h-3.5 w-3.5" /> Generated on {formatDate(searchedCode.created_at)}
                      </CardDescription>
                    </div>
                    
                    <Badge 
                      variant={searchedCode.status === 'Active' ? 'default' : 'destructive'}
                      className={`text-sm px-3 py-1 ${searchedCode.status === 'Active' ? 'bg-green-100 text-green-800 hover:bg-green-100' : ''}`}
                    >
                      {searchedCode.status === 'Active' ? <CheckCircle2 className="w-4 h-4 mr-1" /> : <ShieldAlert className="w-4 h-4 mr-1" />}
                      {searchedCode.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-b">
                    
                    {/* Details Column */}
                    <div className="p-6 space-y-6">
                      <div className="space-y-1">
                        <Label className="text-gray-500 text-xs uppercase tracking-wider">Associated Product</Label>
                        <div className="flex items-center gap-2 font-medium text-lg">
                          <Package className="h-5 w-5 text-primary" />
                          {searchedCode.beauty_product?.name || 'Unknown Product'}
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <Label className="text-gray-500 text-xs uppercase tracking-wider">Assigned Batch / Customer</Label>
                        <div className="flex items-center gap-2 font-medium">
                          <User className="h-5 w-5 text-gray-400" />
                          {searchedCode.customer_name || 'N/A'}
                        </div>
                      </div>
                    </div>

                    {/* Analytics Column */}
                    <div className="p-6 space-y-6 bg-gray-50/30">
                      <div className="space-y-4">
                        <Label className="text-gray-500 text-xs uppercase tracking-wider">Validation History</Label>
                        
                        <div className="flex items-end gap-2">
                          <span className="text-5xl font-bold tracking-tighter text-gray-800">{searchedCode.validation_count}</span>
                          <span className="text-gray-500 font-medium mb-1.5">/ {searchedCode.max_validations}</span>
                          <span className="text-gray-400 text-sm mb-1.5 ml-1">uses</span>
                        </div>
                        
                        {/* Progress bar visual */}
                        <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${searchedCode.validation_count >= searchedCode.max_validations ? 'bg-red-500' : 'bg-primary'}`} 
                            style={{ width: `${Math.min(100, (searchedCode.validation_count / searchedCode.max_validations) * 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Admin Actions */}
                  <div className="p-6 bg-gray-50 flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                      {searchedCode.status === 'Active' 
                        ? 'If you suspect this code has been leaked, you can manually disable it.' 
                        : 'This code is currently disabled and cannot be validated by customers.'}
                    </p>
                    <Button 
                      onClick={toggleCodeStatus} 
                      disabled={isTogglingStatus}
                      variant={searchedCode.status === 'Active' ? 'destructive' : 'default'}
                      className="min-w-[140px]"
                    >
                      {isTogglingStatus ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <SwitchCamera className="h-4 w-4 mr-2" />}
                      {searchedCode.status === 'Active' ? 'Deactivate Code' : 'Reactivate Code'}
                    </Button>
                  </div>
                  
                </CardContent>
              </Card>
            ) : (
              <Card className="border-dashed border-2 bg-gray-50/50">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Search className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Code Not Found</h3>
                  <p className="text-gray-500 max-w-sm">
                    We couldn't find ANY record of <strong>"{searchQuery}"</strong> in the database. Please check the exact characters and try again.
                  </p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
