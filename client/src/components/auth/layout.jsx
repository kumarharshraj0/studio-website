import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white relative overflow-hidden font-sans">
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
