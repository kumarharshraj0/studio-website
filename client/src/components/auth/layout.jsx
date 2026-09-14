import { Outlet, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white relative overflow-hidden font-sans">
      {/* Back to Home Button */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 md:top-10 md:left-10 z-50 flex items-center gap-3 text-gray-500 hover:text-gray-900 transition-colors group"
      >
        <div className="h-10 w-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center group-hover:shadow-md transition-all">
          <ArrowLeft className="w-5 h-5" />
        </div>
        <span className="text-[11px] font-bold uppercase tracking-widest hidden sm:block">Back to Store</span>
      </Link>

      {/* Premium Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-slate-100/50 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
      
      <div className="relative z-10 w-full max-w-[500px] mx-auto px-6 py-12">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
