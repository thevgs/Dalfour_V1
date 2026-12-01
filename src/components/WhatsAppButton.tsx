"use client";

import WhatsappSvg from "./WhatsappSvg";

const WhatsAppButton = () => {
  const phoneNumber = "6281234567890"; // Replace with your actual WhatsApp number
  const message = "Hello, I'm interested in your products!"; // Default message

  const handleClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50 flex items-center justify-center"
      aria-label="Contact on WhatsApp"
    >
      <WhatsappSvg />
    </button>
  );
};

export default WhatsAppButton;
