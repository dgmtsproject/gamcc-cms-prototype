"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Directory", href: "/directory" },
  { name: "News", href: "/blog" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Assuming the home page has a dark hero section, we need white text at the top.
  // Other pages might have light backgrounds, but since this is a prototype,
  // we'll keep the home hero text white and switch to dark text on scroll.
  const isHome = pathname === "/";
  const useLightText = !isScrolled && isHome;

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 ease-in-out",
        isScrolled ? "glass py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-brand-emerald text-white flex items-center justify-center font-display font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
            G
          </div>
          <span className={cn("font-display font-bold text-xl tracking-tight transition-colors", 
            useLightText ? "text-white drop-shadow-md" : "text-brand-navy"
          )}>
            GAMCC
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-emerald relative",
                pathname === link.href ? "text-brand-emerald" : (useLightText ? "text-gray-200" : "text-gray-600")
              )}
            >
              {link.name}
              {pathname === link.href && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-emerald rounded-full"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/admin"
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2",
              useLightText 
                ? "text-white hover:bg-white/10" 
                : "text-brand-navy hover:bg-gray-100"
            )}
          >
            <Settings className="w-4 h-4" />
            Admin
          </Link>
          <Link
            href="/contact"
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-1 group",
              useLightText 
                ? "bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20" 
                : "bg-brand-navy text-white hover:bg-brand-navy-light"
            )}
          >
            Become a Member
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={cn("md:hidden p-2", useLightText ? "text-white" : "text-brand-navy")}
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col"
          >
            <div className="p-5 flex justify-between items-center border-b border-gray-100">
              <span className="font-display font-bold text-xl text-brand-navy">
                GAMCC
              </span>
              <button
                className="p-2 text-gray-500 hover:text-brand-navy bg-gray-100 rounded-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <nav className="flex-1 px-6 py-8 flex flex-col gap-6 overflow-y-auto">
              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "text-2xl font-display font-medium block",
                      pathname === link.href ? "text-brand-emerald" : "text-gray-800"
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.1 }}
                className="mt-6 flex flex-col gap-4 pb-8 border-t border-gray-100 pt-8"
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-4 rounded-xl bg-brand-navy text-white text-center font-medium shadow-lg flex items-center justify-center gap-2"
                >
                  Become a Member
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-4 rounded-xl bg-gray-100 text-brand-navy text-center font-medium flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                >
                  <Settings className="w-5 h-5" />
                  CMS Admin Access
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
