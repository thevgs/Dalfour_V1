"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Droplets, Sparkles, Heart, Shield, Zap } from 'lucide-react';

const Ingredients: React.FC = () => {
  const ingredients = [
    {
      icon: <Leaf className="w-8 h-8 text-green-600" />,
      name: "Natural Extracts",
      description: "Pure botanical extracts that nourish and revitalize your skin with nature's finest ingredients.",
      color: "from-green-100 to-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: <Droplets className="w-8 h-8 text-blue-600" />,
      name: "Hyaluronic Acid",
      description: "Deep hydration that plumps and smooths skin, reducing fine lines and improving texture.",
      color: "from-blue-100 to-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: <Sparkles className="w-8 h-8 text-yellow-600" />,
      name: "Vitamin C",
      description: "Brightening and antioxidant properties that restore radiance and protect against environmental damage.",
      color: "from-yellow-100 to-yellow-50",
      borderColor: "border-yellow-200"
    },
    {
      icon: <Heart className="w-8 h-8 text-pink-600" />,
      name: "Peptides",
      description: "Advanced peptides that stimulate collagen production for firmer, more youthful-looking skin.",
      color: "from-pink-100 to-pink-50",
      borderColor: "border-pink-200"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Graphics */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-yellow-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-green-200 text-green-700 font-medium text-sm mb-6">
            <Leaf className="w-4 h-4" />
            Key Ingredients
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Pure, Powerful
            <span className="block text-green-600">Ingredients</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our products are formulated with carefully selected, premium ingredients that deliver visible results for your skin.
          </p>
        </motion.div>

        {/* Central Product Display */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center mb-16"
        >
          <div className="relative">
            <div className="w-48 h-48 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-32 h-32 bg-gradient-to-br from-green-300 to-green-400 rounded-full flex items-center justify-center">
                <Droplets className="w-16 h-16 text-white" />
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center"
            >
              <Sparkles className="w-4 h-4 text-white" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center"
            >
              <Heart className="w-3 h-3 text-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ingredients.map((ingredient, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              {/* Connecting Line */}
              <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-0.5 bg-gradient-to-r from-green-200 to-transparent"></div>
              
              <motion.div 
                whileHover={{ scale: 1.05, y: -5 }}
                className={`bg-gradient-to-br ${ingredient.color} ${ingredient.borderColor} border-2 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                  <div className="w-full h-full bg-gradient-to-br from-white to-transparent rounded-full"></div>
                </div>
                
                <div className="relative z-10">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center mb-4"
                  >
                    {ingredient.icon}
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {ingredient.name}
                  </h3>
                  
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {ingredient.description}
                  </p>
                </div>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <Shield className="w-5 h-5" />
            Discover Our Products
            <Zap className="w-5 h-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Ingredients;
