"use client";
import { useEffect, useState } from "react";
import { BookOpen, Plus, Trash2, BookMarked, MoreHorizontal } from "lucide-react";

const CLASS_ID = "123456"; // dynamic later

export default function SubjectsPage() {
  const [subject, setSubject] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);

  // token
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  /* =========================
      FETCH SUBJECTS
  ========================== */
  const fetchSubjects = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `/api/subjects/class/${CLASS_ID}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await res.json();
      setSubjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  /* =========================
      ADD SUBJECT
  ========================== */
  const addSubject = async (e) => {
    e.preventDefault();
    if (!subject.trim()) return;

    try {
      const res = await fetch("/api/subjects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: subject,
          classId: CLASS_ID,
        }),
      });

      const data = await res.json();
      setSubjects((prev) => [...prev, data]);
      setSubject("");
    } catch (err) {
      console.error(err);
    }
  };

  /* =========================
      DELETE SUBJECT
  ========================== */
  const removeSubject = async (id) => {
    if (!confirm("Delete this subject?")) return;

    try {
      await fetch(`/api/subjects/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSubjects((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Subject Management</h1>
          <p className="text-slate-500 text-sm">
            Define and organize curriculum subjects
          </p>
        </div>

        {/* Add Subject */}
        <form onSubmit={addSubject} className="flex gap-2">
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Chemistry"
            className="px-4 py-2 border rounded-xl"
          />
          <button className="bg-blue-600 text-white px-5 py-2 rounded-xl flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add
          </button>
        </form>
      </div>

      {/* Subjects List */}
      <div className="bg-white rounded-2xl border">
        <div className="p-4 border-b flex justify-between">
          <h2 className="font-semibold flex gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            Subjects ({subjects.length})
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-center text-slate-400">Loading...</p>
        ) : subjects.length ? (
          subjects.map((s) => (
            <div
              key={s._id}
              className="flex justify-between items-center p-4 hover:bg-slate-50"
            >
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <BookOpen className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold">{s.name}</h3>
                  <span className="text-xs text-slate-500">
                    {s._id.slice(-6)}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="p-2 rounded-lg hover:bg-slate-100">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
                <button
                  onClick={() => removeSubject(s._id)}
                  className="p-2 hover:bg-rose-50 hover:text-rose-600 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center text-slate-400">
            <BookMarked className="mx-auto mb-3 opacity-20" />
            No subjects found
          </div>
        )}
      </div>
    </div>
  );
}
