"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Users, 
  BookOpen, 
  ClipboardCheck, 
  LogOut, 
  Menu,
  X,
  BarChart3 
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const adminData = localStorage.getItem("admin");
    if (adminData) {
      try {
        setAdmin(JSON.parse(adminData));
      } catch (error) {
        console.error("Error parsing admin data:", error);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    router.push("/login");
  };

  // const menuItems = [
  //   { id: "overview", label: "Overview", icon: BarChart3, href: "/dashboard" },
  //   { id: "students", label: "Students", icon: Users, href: "/dashboard/students" },
  //   { id: "classes", label: "Classes", icon: BookOpen, href: "/dashboard/classes" },
  //   { id: "attendance", label: "Attendance", icon: ClipboardCheck, href: "/dashboard/attendance" },
  // ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      {/* <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-slate-900 text-white transition-all duration-300 flex flex-col`}
      >
        Logo
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="font-bold">Smart Attendance</h1>
                <p className="text-xs text-slate-400">Admin Panel</p>
              </div>
            )}
          </div>
        </div>

        Menu Items
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg transition text-slate-300 hover:bg-slate-800"
              >
                <Icon className="w-5 h-5" />
                {sidebarOpen && <span>{item.label}</span>}
              </a>
            );
          })}
        </nav>

        Logout Button
        <div className="p-4 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 transition"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div> */}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        {/* <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-slate-100 rounded-lg"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-medium text-slate-900">{admin?.name}</p>
              <p className="text-sm text-slate-500">{admin?.email}</p>
            </div>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              {admin?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </div> */}

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900">
                Welcome, {admin?.name}! 👋
              </h1>
              <p className="text-slate-500 mt-2">
                Manage attendance, students, and classes efficiently
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">Total Students</p>
                    <p className="text-2xl font-bold mt-2">0</p>
                  </div>
                  <Users className="w-12 h-12 text-blue-600 opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">Total Classes</p>
                    <p className="text-2xl font-bold mt-2">0</p>
                  </div>
                  <BookOpen className="w-12 h-12 text-green-600 opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">Today's Records</p>
                    <p className="text-2xl font-bold mt-2">0</p>
                  </div>
                  <ClipboardCheck className="w-12 h-12 text-purple-600 opacity-20" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm">Average Attendance</p>
                    <p className="text-2xl font-bold mt-2">0%</p>
                  </div>
                  <BarChart3 className="w-12 h-12 text-orange-600 opacity-20" />
                </div>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a
                  href="/dashboard/students"
                  className="p-4 border-2 border-slate-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition"
                >
                  <Users className="w-6 h-6 text-blue-600 mb-2" />
                  <p className="font-semibold text-slate-900">Manage Students</p>
                  <p className="text-sm text-slate-500">Add, edit, or remove students</p>
                </a>

                <a
                  href="/dashboard/attendance"
                  className="p-4 border-2 border-slate-200 rounded-lg hover:border-green-600 hover:bg-green-50 transition"
                >
                  <ClipboardCheck className="w-6 h-6 text-green-600 mb-2" />
                  <p className="font-semibold text-slate-900">Mark Attendance</p>
                  <p className="text-sm text-slate-500">Track daily attendance records</p>
                </a>

                <a
                  href="/dashboard/classes"
                  className="p-4 border-2 border-slate-200 rounded-lg hover:border-purple-600 hover:bg-purple-50 transition"
                >
                  <BookOpen className="w-6 h-6 text-purple-600 mb-2" />
                  <p className="font-semibold text-slate-900">Manage Classes</p>
                  <p className="text-sm text-slate-500">Create and manage classes</p>
                </a>

                <a
                  href="/dashboard/records"
                  className="p-4 border-2 border-slate-200 rounded-lg hover:border-orange-600 hover:bg-orange-50 transition"
                >
                  <BarChart3 className="w-6 h-6 text-orange-600 mb-2" />
                  <p className="font-semibold text-slate-900">View Reports</p>
                  <p className="text-sm text-slate-500">Generate attendance reports</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}