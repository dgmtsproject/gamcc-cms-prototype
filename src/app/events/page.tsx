"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Search, Filter } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export default function Events() {
  const events = [
    {
      id: 1,
      title: "Annual Business Summit 2026",
      date: "May 15, 2026",
      month: "MAY",
      day: "15",
      time: "9:00 AM - 5:00 PM",
      location: "Georgia World Congress Center",
      category: "Conference",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
      description: "Join us for our largest event of the year, bringing together hundreds of Muslim business leaders across the state for keynote speeches, breakout sessions, and unparalleled networking."
    },
    {
      id: 2,
      title: "Tech Innovators Networking Mixer",
      date: "Jun 02, 2026",
      month: "JUN",
      day: "02",
      time: "6:30 PM - 8:30 PM",
      location: "Atlanta Tech Village",
      category: "Networking",
      image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=2070&auto=format&fit=crop",
      description: "An evening dedicated to professionals in the technology sector. Connect with founders, engineers, and investors in a relaxed environment."
    },
    {
      id: 3,
      title: "Leadership Workshop: Scaling Operations",
      date: "Jun 18, 2026",
      month: "JUN",
      day: "18",
      time: "1:00 PM - 4:00 PM",
      location: "GAMCC Headquarters",
      category: "Workshop",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
      description: "An intensive workshop led by industry veterans focusing on operational scaling strategies for businesses hitting the $1M-$5M revenue mark."
    },
    {
      id: 4,
      title: "Women in Business Breakfast",
      date: "Jul 10, 2026",
      month: "JUL",
      day: "10",
      time: "8:00 AM - 10:00 AM",
      location: "The Commerce Club",
      category: "Special Event",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop",
      description: "A dedicated morning session celebrating and empowering female entrepreneurs within the GAMCC community."
    }
  ];

  return (
    <div className="flex flex-col w-full pt-20">
      <Breadcrumbs />
      
      {/* Header */}
      <section className="bg-brand-navy py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Events & Programs
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Register for upcoming networking mixers, workshops, and our annual summits.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50 flex-1">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="relative w-full md:max-w-md">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search events by name or location..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20 transition-all outline-none bg-gray-50/50"
              />
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors">
                <Filter className="w-4 h-4" />
                Category
              </button>
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors">
                <Calendar className="w-4 h-4" />
                Month View
              </button>
            </div>
          </div>

          {/* Event List */}
          <div className="space-y-6">
            {events.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 group flex flex-col md:flex-row"
              >
                {/* Date Block */}
                <div className="md:w-48 bg-gray-50 text-center flex flex-col items-center justify-center p-6 border-b md:border-b-0 md:border-r border-gray-100 shrink-0">
                  <span className="text-brand-emerald font-bold text-4xl mb-1">{event.day}</span>
                  <span className="text-gray-500 font-semibold tracking-widest text-sm uppercase">{event.month}</span>
                  <div className="mt-4 px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-600">
                    {event.category}
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-brand-emerald transition-colors">{event.title}</h3>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm text-gray-600 mb-4 font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-brand-emerald" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-brand-emerald" />
                        {event.location}
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6 max-w-3xl">{event.description}</p>
                  </div>
                  
                  <div>
                    <Link 
                      href="/contact" 
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-navy hover:bg-brand-navy-light text-white font-medium rounded-full transition-colors shadow-md group-hover:shadow-lg"
                    >
                      Register for Event
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Optional Image side */}
                <div className="hidden lg:block w-72 shrink-0">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
