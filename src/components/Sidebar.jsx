"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  CheckSquare, 
  ClipboardList, 
  UserCircle 
} from "lucide-react"; // Using lucide-react for icons

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Classes", href: "/dashboard/classes", icon: Users },
  { name: "Subjects", href: "/dashboard/subjects", icon: BookOpen },
  { name: "Attendance", href: "/dashboard/attendance", icon: CheckSquare },
  { name: "Records", href: "/dashboard/records", icon: ClipboardList },
  { name: "Profile", href: "/dashboard/profile", icon: UserCircle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col w-64 h-screen bg-slate-900 text-slate-300 border-r border-slate-800">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg"></div> {/* Simple Logo placeholder */}
          Attendance
        </h2>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group
                ${isActive 
                  ? "bg-blue-600 text-white" 
                  : "hover:bg-slate-800 hover:text-white"}
              `}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
        v1.0.4 - School Management
      </div>
    </aside>
  );
}