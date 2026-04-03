"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show if not previously accepted (using sessionStorage for prototype purposes)
    const hasAccepted = sessionStorage.getItem("gamcc_cookie_consent");
    if (!hasAccepted) {
      // Delay showing banner slightly for better UX
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    sessionStorage.setItem("gamcc_cookie_consent", "true");
    setIsVisible(false);
  };

  const rejectNonEssential = () => {
    sessionStorage.setItem("gamcc_cookie_consent", "rejected");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.1 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 pb-6 md:pb-8 pointer-events-none"
        >
          <div className="container mx-auto max-w-6xl pointer-events-auto">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200 p-6 md:flex items-center gap-8 justify-between relative overflow-hidden">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-2 h-full bg-brand-emerald" />
              
              <button 
                onClick={rejectNonEssential}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 md:hidden"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-4 mb-6 md:mb-0">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-brand-emerald flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold mb-1">Your Privacy Choices</h4>
                  <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
                    We use cookies and similar technologies to enhance your experience, analyze site usage, and support our networking initiatives as outlined in our <a href="/privacy" className="text-brand-emerald hover:underline">Privacy Policy</a>. Please let us know your preferences.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button 
                  onClick={rejectNonEssential}
                  className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Essential Only
                </button>
                <button 
                  onClick={acceptAll}
                  className="px-6 py-2.5 rounded-full text-sm font-medium text-white bg-brand-navy hover:bg-brand-navy-light shadow-md transition-colors whitespace-nowrap"
                >
                  Accept All Cookies
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
