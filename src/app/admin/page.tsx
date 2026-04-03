"use client";

import { Activity, Users, FileText, Image as ImageIcon, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    { name: "Total Events", value: "24", change: "+12%", icon: Activity },
    { name: "Content Pages", value: "8", change: "Updated Today", icon: FileText },
    { name: "Media Assets", value: "142", change: "+3 this week", icon: ImageIcon },
    { name: "Active Members", value: "512", change: "+18%", icon: Users },
  ];

  const recentActivity = [
    { action: "Updated homepage content", user: "Admin", time: "2 hours ago" },
    { action: "Added new event 'Business Summit'", user: "Admin", time: "5 hours ago" },
    { action: "Uploaded 5 new images", user: "Admin", time: "1 day ago" },
    { action: "Deleted draft event", user: "Admin", time: "2 days ago" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Welcome back, Admin!</h2>
          <p className="text-gray-500">Here's what's happening with your website today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-500 font-medium">{stat.name}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-emerald" />
            Quick Actions
          </h3>
          <div className="space-y-3">
            <Link href="/admin/content" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-brand-emerald hover:bg-emerald-50/50 transition-colors group">
              <div>
                <h4 className="font-semibold text-gray-800 group-hover:text-brand-emerald transition-colors">Edit Homepage</h4>
                <p className="text-sm text-gray-500">Update the main landing page text</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-brand-emerald transition-colors" />
            </Link>
            <Link href="/admin/events" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-brand-emerald hover:bg-emerald-50/50 transition-colors group">
              <div>
                <h4 className="font-semibold text-gray-800 group-hover:text-brand-emerald transition-colors">Post New Event</h4>
                <p className="text-sm text-gray-500">Add a workshop or networking session</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-brand-emerald transition-colors" />
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
          <div className="space-y-6">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-brand-emerald mt-2 shrink-0 relative">
                  {i !== recentActivity.length - 1 && (
                    <div className="absolute top-2 left-1/2 -ml-[1px] w-[2px] h-12 bg-gray-100" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    <span className="font-medium text-gray-600">{activity.user}</span>
                    <span>•</span>
                    <span>{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
