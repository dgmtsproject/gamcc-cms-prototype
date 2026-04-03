"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export default function Contact() {
  return (
    <div className="flex flex-col w-full pt-20">
      <Breadcrumbs />
      
      {/* Header */}
      <section className="bg-brand-navy py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-emerald/10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
              Whether you're inquiring about membership, seeking a partnership, or just have a question, our team is ready to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-gray-50 relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
              >
                <h3 className="text-2xl font-display font-bold text-brand-navy mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-brand-emerald flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Our Office</h4>
                      <p className="text-gray-600 line-clamp-2">123 Peachtree Street NW<br/>Atlanta, GA 30303</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-brand-emerald flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                      <p className="text-gray-600">(404) 555-0123</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-brand-emerald flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                      <p className="text-brand-emerald font-medium">info@gamcc.org</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4">Office Hours</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 5:00 PM</span></li>
                    <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 2:00 PM</span></li>
                    <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-emerald/5 rounded-bl-full" />
                
                <h3 className="text-3xl font-display font-bold text-brand-navy mb-2 relative z-10">Send us a Message</h3>
                <p className="text-gray-500 mb-8 max-w-lg relative z-10">Fill out the form below and our team will get back to you within 24 business hours.</p>

                <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">First Name</label>
                      <input type="text" className="w-full p-4 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all outline-none bg-gray-50/50" placeholder="John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Last Name</label>
                      <input type="text" className="w-full p-4 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all outline-none bg-gray-50/50" placeholder="Doe" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Email Address</label>
                      <input type="email" className="w-full p-4 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all outline-none bg-gray-50/50" placeholder="john@company.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                      <input type="tel" className="w-full p-4 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all outline-none bg-gray-50/50" placeholder="(555) 000-0000" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Inquiry Type</label>
                    <select className="w-full p-4 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all outline-none bg-gray-50/50 appearance-none">
                      <option value="">Select an option...</option>
                      <option value="membership">Membership Application</option>
                      <option value="events">Events & Programs</option>
                      <option value="sponsor">Sponsorship Opportunities</option>
                      <option value="other">General Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Message</label>
                    <textarea rows={5} className="w-full p-4 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all outline-none bg-gray-50/50 resize-none" placeholder="How can we help you?"></textarea>
                  </div>

                  {/* Privacy By Design - Explicit Opt In */}
                  <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <input type="checkbox" id="consent" className="mt-1 w-4 h-4 text-brand-emerald border-gray-300 rounded focus:ring-brand-emerald" defaultChecked={false} />
                    <label htmlFor="consent" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
                      I consent to having GAMCC collect my submitted info so they can respond to my inquiry. I understand that my data will be handled in accordance with the <a href="/privacy" className="text-brand-emerald hover:underline">Privacy Policy</a>.
                    </label>
                  </div>

                  <button type="submit" className="w-full sm:w-auto px-8 py-4 bg-brand-navy hover:bg-brand-navy-light text-white font-medium rounded-full transition-colors flex items-center justify-center gap-2 shadow-lg">
                    Send Message
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
