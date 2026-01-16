import { Users, BookOpen, CalendarCheck, ShieldCheck, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, Admin. Here's what's happening today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Classes */}
        <StatCard 
          title="Total Classes" 
          value="4" 
          icon={<Users className="text-blue-600" />} 
          trend="+1 this month"
          color="blue"
        />

        {/* Subjects */}
        <StatCard 
          title="Total Subjects" 
          value="12" 
          icon={<BookOpen className="text-purple-600" />} 
          trend="Across all years"
          color="purple"
        />

        {/* Attendance Days */}
        <StatCard 
          title="Attendance Days" 
          value="28" 
          icon={<CalendarCheck className="text-emerald-600" />} 
          trend="Current Semester"
          color="emerald"
        />

        {/* Admin Status */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 font-medium text-sm">System Status</h3>
            <div className="p-2 bg-orange-50 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-xl font-bold text-slate-900 uppercase tracking-wider text-sm">Admin Active</p>
          </div>
        </div>
      </div>

      {/* Placeholder for future Charts/Recent Activity */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 h-64 flex items-center justify-center text-slate-400 italic">
          Weekly Attendance Chart Placeholder
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 h-64 flex items-center justify-center text-slate-400 italic">
          Recent Activity Feed
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend, color }) {
  const colorMap = {
    blue: "bg-blue-50",
    purple: "bg-purple-50",
    emerald: "bg-emerald-50",
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-500 font-medium text-sm">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-slate-400">
        <TrendingUp className="w-3 h-3 text-emerald-500" />
        {trend}
      </div>
    </div>
  );
}