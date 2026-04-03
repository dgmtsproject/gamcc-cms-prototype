"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Search, FileText } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export default function Blog() {
  const posts = [
    {
      category: "Economy",
      title: "Georgia's Q2 Business Growth Outpaces National Average",
      excerpt: "Discover why local enterprises are seeing record-breaking quarters despite national economic headwinds and what sectors are leading the charge.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop",
      date: "August 12, 2026",
      author: "Research Team"
    },
    {
      category: "Technology",
      title: "How Members are Adapting to New Supply Chain AI",
      excerpt: "A deep dive into the tech tools that are streamlining operations for logistics companies in Atlanta. Featuring case studies from two GAMCC member firms.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
      date: "July 28, 2026",
      author: "Tech Committee"
    },
    {
      category: "Policy",
      title: "Understanding the 2026 State Tax Incentives",
      excerpt: "What the new legislative changes mean for your small business bottom line this fiscal year. A comprehensive breakdown on deductions.",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop",
      date: "July 15, 2026",
      author: "Policy Advocacy Board"
    },
    {
      category: "Success Story",
      title: "From Startup to State-Wide: The Story of Halal Logistics Group",
      excerpt: "Read about how one member navigated early funding challenges to build a logistics empire spanning Georgia, Florida, and Alabama.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2000&auto=format&fit=crop",
      date: "July 02, 2026",
      author: "Editorial Team"
    },
    {
      category: "Chamber News",
      title: "GAMCC Announces New Mentorship Cohort Lineup",
      excerpt: "We are thrilled to announce the 24 business leaders who will be mentoring our latest cohort of promising startup founders.",
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=2000&auto=format&fit=crop",
      date: "June 20, 2026",
      author: "Admin"
    },
    {
      category: "Economy",
      title: "Real Estate Trends for Commercial Properties in Metro Atlanta",
      excerpt: "An analysis of the shrinking commercial footprint trend and what it means for negotiating your next office or retail space lease.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop",
      date: "June 05, 2026",
      author: "Research Team"
    }
  ];

  return (
    <div className="flex flex-col w-full pt-20">
      <Breadcrumbs />
      
      {/* Header */}
      <section className="bg-brand-navy py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-emerald/10 mix-blend-overlay" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              News & Insights
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Market intelligence, member success stories, and updates from the Chamber.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-gray-50 flex-1">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-12 border-b border-gray-200 pb-8">
            <div className="flex-1 flex gap-2 overflow-x-auto pb-2 -mb-2">
              <button className="px-5 py-2.5 bg-brand-navy text-white rounded-full text-sm font-medium whitespace-nowrap hidden md:block">All Articles</button>
              {["Economy", "Policy", "Technology", "Success Story", "Chamber News"].map(tag => (
                <button key={tag} className="px-5 py-2.5 bg-white border border-gray-200 hover:border-brand-emerald text-gray-700 hover:text-brand-emerald rounded-full text-sm font-medium whitespace-nowrap transition-colors">
                  {tag}
                </button>
              ))}
            </div>
            <div className="relative w-full md:max-w-xs shrink-0 mt-4 md:mt-0">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all text-sm bg-white shadow-sm"
              />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group flex flex-col h-full hover:-translate-y-1"
              >
                <div className="h-56 overflow-hidden relative">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-bold text-brand-emerald shadow-sm">
                    {post.category}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs font-semibold text-gray-400 mb-4">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span>{post.author}</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-emerald transition-colors line-clamp-2 leading-snug">{post.title}</h4>
                  <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed flex-1">{post.excerpt}</p>
                  
                  <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-brand-navy group-hover:text-brand-emerald transition-colors inline-flex items-center gap-2">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </span>
                    <button className="text-gray-400 hover:text-brand-emerald transition-colors" title="Save for later">
                      <FileText className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="px-8 py-3 bg-white border border-gray-200 hover:border-brand-emerald text-brand-navy hover:text-brand-emerald font-semibold rounded-full shadow-sm transition-all inline-flex items-center gap-2">
               Load More Articles
            </button>
          </div>

        </div>
      </section>
    </div>
  );
}
