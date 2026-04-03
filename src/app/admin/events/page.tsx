"use client";

import { Plus, Search, MoreVertical, Edit2, Trash2 } from "lucide-react";

export default function EventsManager() {
  const events = [
    { id: 1, title: "Annual Business Summit 2026", date: "May 15, 2026", status: "Published", attendees: 124 },
    { id: 2, title: "Tech Innovators Networking Mixer", date: "Jun 02, 2026", status: "Published", attendees: 45 },
    { id: 3, title: "Leadership Workshop: Scaling Operations", date: "Jun 18, 2026", status: "Draft", attendees: 0 },
    { id: 4, title: "Women in Business Breakfast", date: "Jul 10, 2026", status: "Published", attendees: 89 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Events Management</h2>
          <p className="text-gray-500 text-sm">Schedule and manage upcoming chamber events and programs.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-brand-emerald hover:bg-brand-emerald-light text-white rounded-xl font-medium transition-all shadow-md">
          <Plus className="w-5 h-5" />
          Create Event
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="relative w-full max-w-sm">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search events..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all text-sm"
            />
          </div>
          <div className="flex gap-2">
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-brand-emerald hidden sm:block">
              <option>All Status</option>
              <option>Published</option>
              <option>Drafts</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-gray-100 text-sm text-gray-500 font-medium">
                <th className="px-6 py-4">Event Name & Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 hidden sm:table-cell">Registrations</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 mb-1">{event.title}</div>
                    <div className="text-sm text-gray-500">{event.date}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      event.status === 'Published' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {event.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <div className="text-sm font-medium text-gray-900">{event.attendees}</div>
                    <div className="text-xs text-gray-500">Attendees</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-brand-emerald hover:bg-emerald-50 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500 bg-gray-50/50">
          <span>Showing 1 to 4 of 4 events</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded border border-gray-200 disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 rounded border border-gray-200 disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
