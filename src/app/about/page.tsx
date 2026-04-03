"use client";

import { motion } from "framer-motion";
import { Users, Target, Shield, Heart } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Link from "next/link";

export default function About() {
  return (
    <div className="flex flex-col w-full pt-20">
      <Breadcrumbs />
      
      {/* Header */}
      <section className="bg-brand-navy py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-brand-emerald-light text-sm font-medium mb-6">
              Our Story & Mission
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-6">
              Empowering Ethical Business Practices
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
              We are the premier voice and advocate for Muslim-owned businesses accelerating professional connection across the state of Georgia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-6 leading-tight">
                About the Georgia Muslim Chamber of Commerce
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded by a group of dedicated entrepreneurs, GAMCC serves as a hub for professional connection and business development. We believe in the power of ethical commerce to transform communities and drive statewide economic growth.
                </p>
                <p>
                  Our goal is simple but ambitious: to provide market intelligence, topical clarity, and inspiration to accelerate the growth of our members' businesses in a rapidly changing economy.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video lg:aspect-square"
            >
              <img 
                src="https://images.unsplash.com/photo-1577415124236-8e50b1ab8dcd?q=80&w=2000&auto=format&fit=crop" 
                alt="GAMCC Team Meeting" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">The principles that guide our organization and our approach to business advocacy.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Ethical Leadership", icon: Shield, desc: "Promoting integrity, honesty, and transparency in all business dealings." },
              { title: "Community Focus", icon: Heart, desc: "Building strong networks that support and uplift mutual economic goals." },
              { title: "Strategic Growth", icon: Target, desc: "Providing actionable intelligence and targeted opportunities for expansion." },
              { title: "Inclusive Excellence", icon: Users, desc: "Fostering environments where diverse talents and ideas can thrive." }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-brand-emerald flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 line-clamp-3">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Board (Placeholder) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-12 text-center">Board of Directors</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Executive Team", role: "President", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" },
              { name: "Advisory Board", role: "VP of Operations", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" },
              { name: "Treasury", role: "Treasurer", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop" },
              { name: "Communications", role: "Secretary", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop" }
            ].map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-sm">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="font-bold text-lg text-gray-900">{member.name}</h3>
                <p className="text-brand-emerald font-medium text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-emerald text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">Ready to join the Chamber?</h2>
          <Link href="/contact" className="inline-block px-8 py-4 bg-brand-navy hover:bg-brand-navy-light text-white font-medium rounded-full shadow-lg transition-colors">
            Become a Member Today
          </Link>
        </div>
      </section>
    </div>
  );
}
