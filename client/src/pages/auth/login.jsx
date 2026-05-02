import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { loginUser } from "@/store/auth-slice";
import {
  AuthCard,
  AuthHeader,
  AuthInput,
  AuthButton,
  SocialAuth,
} from "@/components/auth/auth-components";

const initialState = {
  email: "",
  password: "",
};

function AuthLogin() {
  const [formData, setFormData] = useState(initialState);
  const { isLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { toast } = useToast();

  function onSubmit(event) {
    event.preventDefault();

    dispatch(loginUser(formData)).then((data) => {
      if (data?.payload?.success) {
        toast({
          title: data?.payload?.message,
        });
      } else {
        toast({
          title: data?.payload?.message,
          variant: "destructive",
        });
      }
    });
  }

  return (
    <AuthCard>
      <AuthHeader 
        title="Login" 
        subtitle="Enter your credentials to access your account" 
      />
      
      <form onSubmit={onSubmit} className="space-y-6">
        <AuthInput
          label="Email"
          icon={Mail}
          type="email"
          name="email"
          placeholder="name@example.com"
          value={formData.email}
          onChange={(event) =>
            setFormData({
              ...formData,
              email: event.target.value,
            })
          }
          required
        />
        
        <AuthInput
          label="Password"
          icon={Lock}
          type="password"
          name="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={(event) =>
            setFormData({
              ...formData,
              password: event.target.value,
            })
          }
          action={
            <Link 
              to="/auth/forgot-password" 
              className="text-[10px] font-bold text-[#1a233a] hover:underline"
            >
              Forgot password?
            </Link>
          }
          required
        />

        <AuthButton type="submit" isLoading={isLoading}>
          Login
        </AuthButton>
      </form>

      <SocialAuth />

      <p className="mt-8 text-center text-xs text-slate-400 font-medium">
        Don't have an account?{" "}
        <Link
          className="text-[#1a233a] font-bold hover:underline ml-1"
          to="/auth/register"
        >
          Register
        </Link>
      </p>
    </AuthCard>
  );
}

export default AuthLogin;
