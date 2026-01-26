"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Calendar,
  Save,
  CheckCircle2,
  X,
  Trash2,
  Plus,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/attendance";

export default function AttendancePage() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [attendanceId, setAttendanceId] = useState(null);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const classId = "66b9f7c8a9e12a0012abcd01";
  const subjectId = "66b9f7f9a9e12a0012abcd02";

  /* =========================
     READ Attendance
  ========================= */
  useEffect(() => {
    fetch(
      `${API_URL}?classId=${classId}&subjectId=${subjectId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.length) {
          const latest = data[0];
          setAttendanceId(latest._id);

          const mappedStudents = latest.records.map((r, i) => ({
            id: i + 1,
            name: r.studentName,
            roll: `2024-${i + 1}`,
            present: r.status === "present",
          }));

          setStudents(mappedStudents);
          setSelectedDate(latest.date);
        }
      })
      .catch(console.error);
  }, []);

  /* =========================
     ADD Student (Local only)
  ========================= */
  const addStudent = () => {
    setStudents((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: "New Student",
        roll: `2024-${Math.floor(Math.random() * 999)}`,
        present: false,
      },
    ]);
  };

  /* =========================
     TOGGLE Attendance
  ========================= */
  const toggleAttendance = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, present: !s.present } : s
      )
    );
  };

  const markAllPresent = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, present: true })));
  };

  /* =========================
     SAVE Attendance (POST)
  ========================= */
  const saveAttendance = async () => {
    const records = students.map((s) => ({
      studentName: s.name,
      status: s.present ? "present" : "absent",
    }));

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          classId,
          subjectId,
          date: selectedDate,
          records,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Attendance saved successfully ✅");
      setAttendanceId(data._id);
    } catch (err) {
      alert(err.message);
    }
  };

  /* =========================
     DELETE Attendance
  ========================= */
  const deleteAttendance = async () => {
    if (!attendanceId) return;

    if (!confirm("Delete attendance record?")) return;

    await fetch(`${API_URL}/${attendanceId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setStudents([]);
    setAttendanceId(null);
  };

  /* =========================
     Derived Data
  ========================= */
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchQuery)
  );

  const presentCount = students.filter((s) => s.present).length;
  const absentCount = students.length - presentCount;

  /* =========================
     UI
  ========================= */
  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="flex justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Mark Attendance</h1>
          <p className="text-sm text-slate-500">
            Computer Science - Section A
          </p>
        </div>

        <div className="flex gap-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border px-3 py-2 rounded-lg"
          />

          <button
            onClick={markAllPresent}
            className="text-blue-600 text-sm"
          >
            Mark all present
          </button>

          <button
            onClick={addStudent}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg"
          >
            <Plus className="w-4 h-4 inline" /> Add Student
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow divide-y">
        {filteredStudents.map((s) => (
          <div
            key={s.id}
            className="flex justify-between p-4 items-center"
          >
            <div>
              <p className="font-semibold">{s.name}</p>
              <p className="text-xs text-slate-500">{s.roll}</p>
            </div>

            <button
              onClick={() => toggleAttendance(s.id)}
              className={`px-4 py-2 rounded-lg border ${
                s.present
                  ? "bg-emerald-50 text-emerald-600"
                  : "text-slate-400"
              }`}
            >
              {s.present ? "Present" : "Absent"}
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={deleteAttendance}
          className="text-rose-600 flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" /> Delete Attendance
        </button>

        <button
          onClick={saveAttendance}
          className="bg-blue-600 text-white px-6 py-2 rounded-xl flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save Attendance
        </button>
      </div>
    </div>
  );
}
