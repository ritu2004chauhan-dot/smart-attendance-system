"use client";
import { useState } from "react";
import { Plus, School, Trash2, MoreVertical, Search, Layers } from "lucide-react";

export default function ClassesPage() {
  const [classes, setClasses] = useState(["CS - Section A", "CS - Section B"]);
  const [className, setClassName] = useState("");

  const addClass = (e) => {
    e.preventDefault();
    if (!className.trim()) return;
    setClasses([...classes, className]);
    setClassName("");
  };

  const removeClass = (index) => {
    setClasses(classes.filter((_, i) => i !== index));
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Class Management</h1>
          <p className="text-slate-500 text-sm">Organize and manage your academic sections</p>
        </div>

        <form onSubmit={addClass} className="flex items-center gap-2">
          <div className="relative">
            <School className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="e.g. Grade 10 - B"
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none w-64 shadow-sm"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-100"
          >
            <Plus className="w-4 h-4" />
            Add Class
          </button>
        </form>
      </div>

      {/* Classes Grid */}
      {classes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {classes.map((c, i) => (
            <div 
              key={i} 
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <Layers className="w-6 h-6 text-blue-600" />
                </div>
                <button 
                   onClick={() => removeClass(i)}
                   className="text-slate-400 hover:text-rose-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              <h3 className="font-bold text-slate-900 text-lg mb-1">{c}</h3>
              <p className="text-slate-500 text-xs mb-4 uppercase tracking-wider font-semibold">Standard Program</p>
              
              <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-sm">
                <span className="text-slate-600 font-medium">0 Students</span>
                <button className="text-blue-600 hover:underline font-medium">View Details</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <div className="bg-slate-50 p-6 rounded-full mb-4">
            <School className="w-12 h-12 text-slate-300" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">No classes found</h3>
          <p className="text-slate-500 max-w-xs text-center mt-1">
            Get started by adding your first class using the form above.
          </p>
        </div>
      )}
    </div>
  );
}