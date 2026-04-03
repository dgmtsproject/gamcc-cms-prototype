"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Users, Briefcase, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 bg-brand-navy overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
            alt="Business networking" 
            className="w-full h-full object-cover opacity-30"
          />
          {/* Decorative shapes */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-emerald/20 rounded-full blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-1/4 translate-x-1/3 right-0 w-80 h-80 bg-brand-gold/20 rounded-full blur-[100px] mix-blend-screen" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-brand-gold-light text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-gold-light animate-pulse" />
                The Next Generation of Business
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Empowering Muslim Businesses In <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald-light to-brand-gold">Georgia</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              We provide market intelligence, topical clarity, and inspiration to accelerate the growth of your business. Join our hub for professional connection.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Link 
                href="/contact" 
                className="px-8 py-4 rounded-full bg-brand-emerald hover:bg-brand-emerald-light text-white font-medium transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2 group"
              >
                Become a Member
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/about" 
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/10 text-white font-medium transition-all flex items-center justify-center"
              >
                Learn More
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <span className="text-white/50 text-xs font-medium tracking-widest uppercase">Scroll Explore</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 w-full h-1/2 bg-brand-emerald"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-brand-navy border-t border-white/5 relative z-20 shadow-2xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Members", value: "500+", icon: Users },
              { label: "Annual Events", value: "50+", icon: Calendar },
              { label: "Business Value Generated", value: "$10M+", icon: Briefcase },
              { label: "Years of Excellence", value: "10+", icon: Award },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-emerald mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-brand-sand relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                  alt="GAMCC Meeting" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-navy/10 mix-blend-overlay" />
              </div>
              <div className="absolute -bottom-10 -right-10 md:-left-10 md:right-auto glass p-8 rounded-2xl max-w-xs shadow-xl hidden md:block">
                <div className="flex gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-800 italic">"GAMCC provided the pivotal networking that scaled our business across the state."</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="h-[2px] w-12 bg-brand-emerald rounded-full"></span>
                <h2 className="text-brand-emerald font-semibold uppercase tracking-widest text-sm">About GAMCC</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-navy mb-6 leading-tight">
                Building a Stronger Community <span className="text-brand-emerald/90 italic font-medium pt-2 block">Together.</span>
              </h3>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                The Georgia Muslim Chamber of Commerce serves as the premier voice and advocate for Muslim-owned businesses across the state. We believe in the power of ethical business practices to transform communities.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Whether you're a recent startup looking for mentorship, or an established enterprise seeking new partnerships, we provide the platform, resources, and connections you need to thrive in today's demanding market.
              </p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {[
                  "Networking Events",
                  "Business Mentorship",
                  "Market Intelligence",
                  "Legislative Advocacy"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-800 font-medium">
                    <div className="w-6 h-6 rounded-full bg-brand-emerald/10 flex items-center justify-center text-brand-emerald shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Link 
                href="/about" 
                className="inline-flex items-center gap-2 pb-1 border-b-2 border-brand-emerald text-brand-navy font-semibold hover:text-brand-emerald transition-colors"
              >
                Discover Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-24 bg-white relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -z-10 rounded-l-3xl border-l border-gray-100" />
        
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="h-[2px] w-12 bg-brand-gold rounded-full"></span>
                <h2 className="text-brand-gold font-semibold uppercase tracking-widest text-sm">Upcoming Programs</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-navy">Events & Gatherings</h3>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link 
                href="/events" 
                className="px-6 py-3 rounded-full border border-gray-200 text-brand-navy font-medium hover:bg-gray-50 transition-colors inline-block"
              >
                View Full Calendar
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Annual Business Summit 2026",
                date: "May 15",
                month: "MAY",
                category: "Conference",
                image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"
              },
              {
                title: "Tech Innovators Networking Mixer",
                date: "Jun 02",
                month: "JUN",
                category: "Networking",
                image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=2070&auto=format&fit=crop"
              },
              {
                title: "Leadership Workshop: Scaling Operations",
                date: "Jun 18",
                month: "JUN",
                category: "Workshop",
                image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-64 rounded-2xl overflow-hidden mb-6 shadow-md group-hover:shadow-xl transition-all">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl text-center shadow-sm">
                    <span className="block text-brand-emerald font-bold text-xl leading-none mb-1">{event.date.split(" ")[1]}</span>
                    <span className="block text-gray-500 font-medium text-xs tracking-wider">{event.month}</span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-brand-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    {event.category}
                  </div>
                </div>
                <h4 className="text-2xl font-display font-bold text-brand-navy mb-3 group-hover:text-brand-emerald transition-colors">{event.title}</h4>
                <div className="flex items-center gap-2 text-brand-emerald font-medium">
                  Register Now <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Spotlight / Testimonials */}
      <section className="py-24 bg-brand-navy border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="h-[2px] w-8 bg-brand-gold rounded-full"></span>
                <h2 className="text-brand-gold font-semibold uppercase tracking-widest text-sm">Member Spotlight</h2>
                <span className="h-[2px] w-8 bg-brand-gold rounded-full"></span>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Success Stories</h3>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "GAMCC's mentorship program directly led to our securing a $500k growth grant. The connections here are invaluable.",
                name: "Sarah Ahmed",
                role: "Founder, TechFlow Solutions",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop"
              },
              {
                quote: "We expanded our supply chain across three states in just two years thanks to the networking events hosted by the chamber.",
                name: "Omar K.",
                role: "CEO, Crescent Logistics",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2000&auto=format&fit=crop"
              },
              {
                quote: "The market intelligence reports gave us the edge we needed to launch our new product line successfully.",
                name: "Dr. Fatima Ali",
                role: "Director, Ali Health Group",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2000&auto=format&fit=crop"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-dark p-8 rounded-3xl relative mt-10 md:mt-0"
              >
                <div className="absolute -top-10 left-8">
                  <div className="w-20 h-20 rounded-full border-4 border-brand-navy overflow-hidden shadow-xl">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="mt-8 mb-6">
                  <svg className="w-8 h-8 text-brand-gold/50 mb-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                  <p className="text-gray-300 italic leading-relaxed">"{testimonial.quote}"</p>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-brand-emerald-light text-sm font-medium">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Insights */}
      <section className="py-24 bg-gray-50 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="h-[2px] w-12 bg-brand-emerald rounded-full"></span>
                <h2 className="text-brand-emerald font-semibold uppercase tracking-widest text-sm">Market Intelligence</h2>
              </div>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-navy">Latest Insights</h3>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 pb-1 border-b-2 border-transparent hover:border-brand-emerald text-brand-navy font-semibold hover:text-brand-emerald transition-colors"
              >
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "Economy",
                title: "Georgia's Q2 Business Growth Outpaces National Average",
                excerpt: "Discover why local enterprises are seeing record-breaking quarters despite national economic headwinds.",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop"
              },
              {
                category: "Technology",
                title: "How Members are Adapting to New Supply Chain AI",
                excerpt: "A deep dive into the tech tools that are streamlining operations for logistics companies in Atlanta.",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop"
              },
              {
                category: "Policy",
                title: "Understanding the 2026 State Tax Incentives",
                excerpt: "What the new legislative changes mean for your small business bottom line this fiscal year.",
                image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop"
              }
            ].map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <div className="h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald mb-3 block">{post.category}</span>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-emerald transition-colors line-clamp-2">{post.title}</h4>
                  <p className="text-gray-600 mb-6 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-brand-navy">
                    Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-emerald" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        {/* Dynamic background shapes */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-white/10 rounded-full blur-[80px]" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-brand-navy/20 rounded-full blur-[80px]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto glass shadow-2xl rounded-[2.5rem] p-10 md:p-16 border border-white/30"
          >
            <h3 className="text-4xl md:text-5xl font-display font-bold text-brand-navy mb-6">Ready to Grow Your Business?</h3>
            <p className="text-gray-700 text-lg mb-10 max-w-2xl mx-auto">
              Join hundreds of successful businesses in Georgia. Get access to exclusive events, vital market intelligence, and a network that elevates your success.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 px-6 py-4 rounded-full border border-gray-200 outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all bg-white"
              />
              <button 
                type="button"
                className="px-8 py-4 rounded-full bg-brand-navy text-white font-medium hover:bg-brand-navy-light transition-colors whitespace-nowrap shadow-lg"
              >
                Join Today
              </button>
            </form>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
