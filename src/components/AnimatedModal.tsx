"use client";


import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

interface AnimatedModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "success" | "error";
  title?: string;
  message?: string;
}

const AnimatedModal: React.FC<AnimatedModalProps> = ({
  isOpen,
  onClose,
  type,
  title,
  message,
}) => {
  const isSuccess = type === "success";

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2,
      },
    },
  };

  const iconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: 0.2,
      },
    },
  };

  const errorShakeVariants = {
    hidden: { x: 0 },
    visible: {
      x: [0, -10, 10, -10, 10, -5, 5, 0],
      transition: { delay: 0.3, duration: 0.5 },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3,
        duration: 0.4,
      },
    },
  };

  // Confetti animation for success
  const ConfettiItem = ({ delay = 0, left = "50%" }) => (
    <motion.div
      className="absolute"
      style={{ left }}
      initial={{ y: -20, opacity: 0 }}
      animate={{
        y: [null, -100, 40],
        opacity: [0, 1, 0],
        scale: [0, 1, 0.5],
      }}
      transition={{
        duration: 1.5,
        delay,
        ease: "easeOut",
      }}
    >
      <div
        className={`h-2 w-2 rounded-full ${
          Math.random() > 0.5 ? "bg-primary" : "bg-pink-300"
        }`}
      />
    </motion.div>
  );

  // Modify the Confetti component to prevent click interference
  const Confetti = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <ConfettiItem
          key={i}
          delay={i * 0.05}
          left={`${10 + Math.random() * 80}%`}
        />
      ))}
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`relative z-10 w-full max-w-sm rounded-xl border border-gray-100 bg-white p-6 shadow-xl`}
          >
            <div className="flex flex-col items-center text-center">
              {/* Icon Container */}
              <motion.div
                variants={isSuccess ? iconVariants : { ...iconVariants, ...errorShakeVariants }}
                initial="hidden"
                animate="visible"
                className={`mb-4 rounded-full p-5 ${
                  isSuccess ? "bg-green-50" : "bg-red-50"
                }`}
              >
                {isSuccess ? (
                  <Check
                    className="h-12 w-12 text-green-500"
                    strokeWidth={2.5}
                  />
                ) : (
                  <X className="h-12 w-12 text-red-500" strokeWidth={2.5} />
                )}
              </motion.div>

              {/* Text */}
              <motion.div
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="space-y-2"
              >
                <h3 className="text-xl font-semibold leading-tight text-gray-900">
                  {title || (isSuccess ? "This code is valid." : "Invalid code or limit exceeded.")}
                </h3>
                <p className="text-sm text-gray-500">
                  {message || (isSuccess
                    ? "Thank you for verifying your product."
                    : "Please check your code and try again.")}
                </p>
              </motion.div>

              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`mt-6 w-full rounded-md py-2 font-medium text-white ${
                  isSuccess ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                }`}
                onClick={onClose}
              >
                {isSuccess ? "Continue" : "Try Again"}
              </motion.button>

              {/* Confetti animation for success */}
              {isSuccess && <Confetti />}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AnimatedModal;
