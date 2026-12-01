"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Droplets, Sparkles, Heart, CheckCircle, Play } from 'lucide-react';

const SkincareRoutine: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Cleanse",
      description: "Gentle cleansing removes impurities and prepares your skin for optimal absorption.",
      product: "Gentle Cleansing Gel",
      color: "from-blue-100 to-blue-50",
      borderColor: "border-blue-200",
      icon: <Droplets className="w-6 h-6 text-blue-600" />
    },
    {
      number: "02", 
      title: "Tone",
      description: "Refreshing toner balances pH levels and prepares skin for the next steps.",
      product: "Refreshing Toner",
      color: "from-green-100 to-green-50",
      borderColor: "border-green-200",
      icon: <Sparkles className="w-6 h-6 text-green-600" />
    },
    {
      number: "03",
      title: "Moisturize",
      description: "Nourishing cream locks in moisture and provides essential nutrients for healthy skin.",
      product: "Nourishing Cream",
      color: "from-pink-100 to-pink-50",
      borderColor: "border-pink-200",
      icon: <Heart className="w-6 h-6 text-pink-600" />
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-green-50 relative overflow-hidden">
      {/* Background Graphics */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-40 h-40 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-20 w-32 h-32 bg-pink-200/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Model/Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="w-full h-96 bg-gradient-to-br from-green-100 to-green-200 rounded-3xl shadow-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-300/20 to-green-400/20"></div>
                
                {/* Floating Product Bottles */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-8 right-8 w-16 h-20 bg-white/90 rounded-lg shadow-lg flex items-center justify-center"
                >
                  <Droplets className="w-8 h-8 text-blue-600" />
                </motion.div>
                
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-8 left-8 w-14 h-18 bg-white/90 rounded-lg shadow-lg flex items-center justify-center"
                >
                  <Heart className="w-6 h-6 text-pink-600" />
                </motion.div>
                
                {/* Center Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-24 h-24 bg-white/80 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg"
                    >
                      <Play className="w-8 h-8 text-green-600" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Perfect Routine</h3>
                    <p className="text-gray-600">Follow our 3-step process for beautiful skin</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
          </motion.div>

          {/* Right Side - Steps */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-green-200 text-green-700 font-medium text-sm mb-6">
                <Play className="w-4 h-4" />
                Skincare Routine
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Your Daily
                <span className="block text-green-600">Skincare Steps</span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Follow our simple 3-step routine for healthy, glowing skin every day.
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Connecting Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute top-16 left-8 w-0.5 h-16 bg-gradient-to-b from-green-200 to-transparent"></div>
                  )}
                  
                  <motion.div 
                    whileHover={{ scale: 1.02, x: 10 }}
                    className={`bg-gradient-to-br ${step.color} ${step.borderColor} border-2 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
                  >
                    {/* Step Number */}
                    <div className="absolute top-4 right-4 text-6xl font-bold text-gray-200/50">
                      {step.number}
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md"
                      >
                        {step.icon}
                      </motion.div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                          {step.title}
                        </h3>
                        
                        <p className="text-gray-600 mb-3 leading-relaxed">
                          {step.description}
                        </p>
                        
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          {step.product}
                        </div>
                      </div>
                    </div>
                    
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="pt-8"
            >
              <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <Play className="w-5 h-5" />
                Start Your Routine
                <ArrowDown className="w-5 h-5" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkincareRoutine;
