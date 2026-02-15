"use client";
import { useEffect, useState } from "react";
import { Plus, School, Trash2, Layers } from "lucide-react";
import { get, post, del, buildQueryString } from "../../../lib/apiClient";

export default function ClassesPage() {
  const [classes, setClasses] = useState([]);
  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");
  const [academicYear, setAcademicYear] = useState("2024-25");
  const [loading, setLoading] = useState(false);

  const parseDataArray = (result) => {
    // Support both raw array and ApiResponse format { success, data }
    if (!result) return [];
    if (Array.isArray(result)) return result;
    if (result && result.data) return result.data;
    return [];
  };

  /* READ – Get All Classes */
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await get("/classes");
        if (!mounted) return;
        setClasses(parseDataArray(res));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  /* CREATE – Add Class */
  const addClass = async (e) => {
    e.preventDefault();
    if (!className.trim() || !section.trim()) return;

    try {
      const payload = {
        name: className,
        section,
        academicYear,
      };

      const res = await post("/classes", payload);
      const created = res && res.data ? res.data : res;
      setClasses((prev) => [created, ...prev]);
      setClassName("");
      setSection("");
    } catch (err) {
      const msg = err?.message || "Failed to add class";
      alert(msg);
    }
  };

  /* DELETE – Remove Class */
  const removeClass = async (id) => {
    if (!confirm("Delete this class?")) return;
    try {
      await del(`/classes/${id}`);
      setClasses((prev) => prev.filter((c) => (c._id || c.id) !== id));
    } catch (err) {
      console.error(err);
      alert(err?.message || "Failed to delete");
    }
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Class Management</h1>
          <p className="text-slate-500 text-sm">Organize and manage your academic sections</p>
        </div>

        {/* Add Class Form */}
        <form onSubmit={addClass} className="flex gap-2 flex-wrap">
          <input
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="Class Name (e.g. CS)"
            className="px-4 py-2 border rounded-xl text-sm"
          />
          <input
            value={section}
            onChange={(e) => setSection(e.target.value)}
            placeholder="Section (e.g. A)"
            className="px-4 py-2 border rounded-xl text-sm"
          />
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold"
          >
            <Plus className="w-4 h-4" />
            Add Class
          </button>
        </form>
      </div>

      {/* Classes Grid */}
      {loading ? (
        <div className="p-8 text-center">Loading classes…</div>
      ) : classes && classes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {classes.map((c) => (
            <div
              key={c._id || c.id}
              className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex justify-between mb-4">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <Layers className="w-6 h-6 text-blue-600" />
                </div>
                <button
                  onClick={() => removeClass(c._id || c.id)}
                  className="text-slate-400 hover:text-rose-500 opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-bold text-lg">{c.name} - Section {c.section}</h3>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{c.academicYear}</p>

              <div className="pt-4 border-t flex justify-between text-sm">
                <span className="text-slate-600">0 Students</span>
                <button className="text-blue-600 hover:underline">View Details</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 bg-white rounded-3xl border-2 border-dashed">
          <School className="w-12 h-12 text-slate-300 mb-4" />
          <h3 className="font-semibold">No classes found</h3>
          <p className="text-slate-500 text-sm">Add your first class to get started</p>
        </div>
      )}
    </div>
  );
}
