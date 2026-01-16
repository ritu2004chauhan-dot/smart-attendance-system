"use client";

import { useRouter, usePathname } from "next/navigation";
import { 
  LogOut, 
  Bell, 
  Search, 
  Settings, 
  ChevronRight, 
  User 
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  // Convert pathname "/dashboard/attendance" to "Dashboard > Attendance"
  const pathSegments = pathname.split("/").filter((item) => item !== "");

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-8 backdrop-blur-md">
      {/* Left Side: Breadcrumbs */}
      <div className="flex items-center gap-2">
        <nav className="flex items-center gap-2 text-sm font-medium">
          {pathSegments.map((segment, index) => (
            <div key={index} className="flex items-center gap-2 capitalize">
              {index > 0 && <ChevronRight className="h-4 w-4 text-slate-400" />}
              <span className={index === pathSegments.length - 1 ? "text-slate-900" : "text-slate-500"}>
                {segment}
              </span>
            </div>
          ))}
        </nav>
      </div>

      {/* Right Side: Actions */}
      <div className="flex items-center gap-4">
        {/* Global Search Placeholder */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Quick search..."
            className="h-9 w-64 rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="h-6 w-[1px] bg-slate-200 mx-2" /> {/* Divider */}

        {/* Action Buttons */}
        <div className="flex items-center gap-1">
          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors">
            <Settings className="h-5 w-5" />
          </button>
        </div>

        {/* User Profile & Logout */}
        <div className="group relative flex items-center gap-3 pl-2">
          <div className="flex flex-col text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-900 leading-tight">Admin User</p>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Super Admin</p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition-all hover:bg-rose-600 active:scale-95"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}