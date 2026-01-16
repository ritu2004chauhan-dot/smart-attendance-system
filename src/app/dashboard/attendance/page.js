"use client";
import { useState } from "react";
import { Check, X, Search, Calendar, Save, CheckCircle2 } from "lucide-react";

export default function AttendancePage() {
  const [students] = useState([
    { id: 1, name: "Student A", roll: "2024-001" },
    { id: 2, name: "Student B", roll: "2024-002" },
    { id: 3, name: "Student C", roll: "2024-003" },
  ]);

  const [attendance, setAttendance] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  const toggle = (id) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const markAll = () => {
    const allPresent = {};
    students.forEach((s) => (allPresent[s.id] = true));
    setAttendance(allPresent);
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mark Attendance</h1>
          <p className="text-slate-500 text-sm">Class: Computer Science - Section A</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="date" 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              defaultValue={new Date().toISOString().split('T')[0]}
            />
          </div>
          <button 
            onClick={markAll}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Mark all present
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Search & Stats Bar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text"
              placeholder="Search students..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
            />
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              Present: {Object.values(attendance).filter(Boolean).length}
            </span>
            <span className="text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
              Absent: {students.length - Object.values(attendance).filter(Boolean).length}
            </span>
          </div>
        </div>

        {/* Student List */}
        <div className="divide-y divide-slate-100">
          {students
            .filter(s => s.name.toLowerCase().includes(searchQuery))
            .map((student) => (
            <div 
              key={student.id}
              className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{student.name}</p>
                  <p className="text-xs text-slate-500">Roll: {student.roll}</p>
                </div>
              </div>

              <button
                onClick={() => toggle(student.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                  attendance[student.id] 
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm" 
                    : "bg-white border-slate-200 text-slate-400 hover:border-slate-300"
                }`}
              >
                {attendance[student.id] ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm font-bold">Present</span>
                  </>
                ) : (
                  <>
                    <X className="w-4 h-4" />
                    <span className="text-sm font-medium">Mark Present</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-end">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-200 transition-all active:scale-95">
            <Save className="w-4 h-4" />
            Save Attendance
          </button>
        </div>
      </div>
    </div>
  );
}