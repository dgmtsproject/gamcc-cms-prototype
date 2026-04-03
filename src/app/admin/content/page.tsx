"use client";

import { useState } from "react";
import { Save, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ContentEditor() {
  const [activeTab, setActiveTab] = useState("homepage");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Mock content state
  const [content, setContent] = useState({
    heroTitle: "Empowering Muslim Businesses In Georgia",
    heroSubtitle: "We provide market intelligence, topical clarity, and inspiration to accelerate the growth of your business. Join our hub for professional connection.",
    aboutHeading: "Building a Stronger Community Together.",
    aboutText: "The Georgia Muslim Chamber of Commerce serves as the premier voice and advocate for Muslim-owned businesses across the state."
  });

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call to save JSON content to Vercel Blob
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Content Management</h2>
          <p className="text-gray-500 text-sm">Edit the text displayed on the public website. Changes apply immediately.</p>
        </div>
        
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-5 py-2.5 bg-brand-emerald hover:bg-brand-emerald-light text-white rounded-xl font-medium transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {isSaving ? "Saving..." : "Publish Changes"}
        </button>
      </div>

      {saved && (
        <div className="bg-emerald-50 text-emerald-700 p-4 rounded-xl flex items-center gap-3 border border-emerald-200 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-5 h-5" />
          <p className="font-medium text-sm">Changes successfully published to the live site.</p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto">
        {[
          { id: "homepage", name: "Homepage" },
          { id: "about", name: "About Page" },
          { id: "contact", name: "Contact Info" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-6 py-3 font-medium text-sm border-b-2 whitespace-nowrap transition-colors",
              activeTab === tab.id 
                ? "border-brand-emerald text-brand-emerald" 
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            )}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Editor Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        {activeTab === "homepage" && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <h3 className="text-lg font-bold text-gray-800">Hero Section</h3>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Main Title</label>
                <input 
                  type="text" 
                  value={content.heroTitle}
                  onChange={(e) => setContent({...content, heroTitle: e.target.value})}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all font-medium"
                />
                <p className="text-xs text-gray-400">The large text displayed at the very top of the homepage.</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Subtitle Text</label>
                <textarea 
                  rows={3}
                  value={content.heroSubtitle}
                  onChange={(e) => setContent({...content, heroSubtitle: e.target.value})}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all resize-none"
                />
              </div>
            </div>

            {/* About Teaser */}
            <div className="space-y-6 pt-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <h3 className="text-lg font-bold text-gray-800">About Teaser Section</h3>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Heading</label>
                <input 
                  type="text" 
                  value={content.aboutHeading}
                  onChange={(e) => setContent({...content, aboutHeading: e.target.value})}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Paragraph</label>
                <textarea 
                  rows={4}
                  value={content.aboutText}
                  onChange={(e) => setContent({...content, aboutText: e.target.value})}
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all"
                />
              </div>
            </div>
          </div>
        )}

        {/* Other tabs placeholder */}
        {activeTab !== "homepage" && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Page fields not configured yet</h3>
            <p className="text-gray-500 mt-2 max-w-sm">This is a prototype. We can add specific fields for every page on your site.</p>
          </div>
        )}
      </div>
    </div>
  );
}
