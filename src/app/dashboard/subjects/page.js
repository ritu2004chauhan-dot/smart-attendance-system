"use client";
import { useState } from "react";
import { BookOpen, Plus, Trash2, Search, BookMarked, MoreHorizontal } from "lucide-react";

export default function SubjectsPage() {
  const [subject, setSubject] = useState("");
  const [subjects, setSubjects] = useState([
    { id: 1, name: "Mathematics", code: "MATH101" },
    { id: 2, name: "Physics", code: "PHY202" },
    { id: 3, name: "Computer Science", code: "CS303" },
  ]);

  const addSubject = (e) => {
    e.preventDefault();
    if (!subject.trim()) return;
    const newSub = {
      id: Date.now(),
      name: subject,
      code: `SUB-${Math.floor(Math.random() * 900) + 100}`,
    };
    setSubjects([...subjects, newSub]);
    setSubject("");
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header & Add Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Subject Management</h1>
          <p className="text-slate-500 text-sm">Define and organize the curriculum subjects.</p>
        </div>

        <form onSubmit={addSubject} className="flex items-center gap-2">
          <div className="relative">
            <BookMarked className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Advanced Chemistry"
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none w-64 shadow-sm"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-100 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Subject
          </button>
        </form>
      </div>

      {/* Subjects List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            Active Subjects ({subjects.length})
          </h2>
          <div className="text-xs text-slate-400 font-medium italic">
            Total subjects registered in system
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {subjects.length > 0 ? (
            subjects.map((s) => (
              <div 
                key={s.id} 
                className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{s.name}</h3>
                    <span className="text-xs font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                      {s.code}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => removeSubject(s.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-slate-400">
              <BookMarked className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No subjects added yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}