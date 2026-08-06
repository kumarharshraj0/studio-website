import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Loader2 } from "lucide-react";

export function AuthCard({ children }) {
  return (
    <div className="w-full bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-8 md:p-12 border border-gray-50/50">
      {children}
    </div>
  );
}

export function AuthHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-4xl font-bold text-[#1a233a] tracking-tight uppercase mb-2">{title}</h1>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{subtitle}</p>
    </div>
  );
}

export function AuthInput({ label, icon: Icon, action, ...props }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center px-1">
        <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</Label>
        {action}
      </div>
      <div className="relative group">
        {Icon && (
          <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-[#1a233a] transition-colors" />
        )}
        <Input
          {...props}
          className={`h-14 rounded-2xl border-slate-100 bg-white text-[#1a233a] placeholder:text-slate-300 focus:border-slate-200 focus:ring-4 focus:ring-slate-50 transition-all ${Icon ? 'pl-12' : 'pl-4'}`}
        />
      </div>
    </div>
  );
}

export function AuthButton({ children, isLoading, disabled, ...props }) {
  return (
    <Button 
      disabled={isLoading || disabled} 
      className="w-full h-14 rounded-2xl bg-[#1a233a] hover:bg-[#253251] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-900/10 flex items-center justify-center gap-3 group"
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          {children}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </>
      )}
    </Button>
  );
}

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useToast } from "@/components/ui/use-toast";
import { googleLogin } from "@/store/auth-slice";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "@/firebase";

export function SocialAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const { toast } = useToast();

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      const user = result.user;
      
      // Dispatch action to our backend
      dispatch(googleLogin({
        userName: user.displayName,
        email: user.email,
        googleId: user.uid,
        profilePicture: user.photoURL
      })).then((data) => {
        if (data?.payload?.success) {
          toast({
            title: data?.payload?.message,
          });
        } else {
          toast({
            title: data?.payload?.message || "Something went wrong",
            variant: "destructive",
          });
        }
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Google Sign-in failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 mt-8">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-100"></span>
        </div>
        <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-[0.3em]">
          <span className="bg-white px-4 text-slate-300">Direct Connect</span>
        </div>
      </div>
      <Button 
        variant="outline" 
        onClick={handleGoogleLogin}
        disabled={isLoading}
        className="w-full h-14 rounded-2xl border-slate-100 bg-slate-50/30 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-3 text-[#1a233a]"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-4 h-4" alt="Google" />
        )}
        Continue with Google
      </Button>
    </div>
  );
}
