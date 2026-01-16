import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-blue-100">
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20 text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-6 animate-fade-in">
          <Zap className="w-4 h-4" />
          <span>Now with real-time analytics</span>
        </div>

        {/* Hero Content */}
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-600">
          Smart Attendance <br /> 
          <span className="text-blue-600">Management System</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          The all-in-one platform for institutions to track, manage, and analyze attendance 
          data with enterprise-grade security and zero friction.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
          >
            Admin Login
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-8 py-4 rounded-xl font-semibold border border-slate-200 hover:bg-slate-50 transition-colors">
            View Demo
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-blue-600" />}
            title="Secure Access"
            desc="Role-based permissions and encrypted data storage."
          />
          <FeatureCard 
            icon={<CheckCircle2 className="w-6 h-6 text-blue-600" />}
            title="Automated Reports"
            desc="Generate weekly and monthly records in one click."
          />
          <FeatureCard 
            icon={<Zap className="w-6 h-6 text-blue-600" />}
            title="Real-time Sync"
            desc="Data updates instantly across all admin devices."
          />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-6 rounded-2xl border border-slate-100 bg-white/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}