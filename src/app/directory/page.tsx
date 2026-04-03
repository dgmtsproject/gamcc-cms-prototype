"use client";

import { motion } from "framer-motion";
import { Users, Lock, Search } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export default function Directory() {
  return (
    <div className="flex flex-col w-full pt-20">
      <Breadcrumbs />
      
      {/* Header */}
      <section className="bg-brand-navy py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Member Directory
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Connect with hundreds of Muslim-owned businesses, professionals, and partners across Georgia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content / Placeholder */}
      <section className="py-20 bg-gray-50 flex-1">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
            
            {/* Mock Directory UI Header */}
            <div className="border-b border-gray-100 p-6 bg-gray-50/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-brand-emerald flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-navy">Official Register</h3>
                  <p className="text-xs text-gray-500">Secure iFrame Integration Demo</p>
                </div>
              </div>
              
              <div className="relative w-full sm:w-64 opacity-50 pointer-events-none">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search members..." className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 bg-white" disabled />
              </div>
            </div>

            {/* Placeholder Content */}
            <div className="py-24 px-6 flex flex-col items-center justify-center text-center">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-24 h-24 bg-gray-50 border border-gray-200 rounded-full flex items-center justify-center mb-6 shadow-sm relative"
              >
                <Lock className="w-8 h-8 text-gray-400" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-emerald text-white rounded-full flex items-center justify-center shadow-sm">
                  <Users className="w-4 h-4" />
                </div>
              </motion.div>
              
              <h4 className="text-2xl font-bold text-brand-navy mb-4">Secure Integration Required</h4>
              <p className="text-gray-600 max-w-lg mx-auto mb-8 leading-relaxed">
                As per the site requirements (Section 1.2.3.5), this section will feature a secure iFrame integration containing the member directory sourced from an external platform.
              </p>
              
              <div className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-500 font-medium rounded-xl border border-gray-200 border-dashed">
                [External Provider iFrame Mount Point]
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
