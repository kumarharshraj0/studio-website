import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { registerUser } from "@/store/auth-slice";
import {
  AuthCard,
  AuthHeader,
  AuthInput,
  AuthButton,
  SocialAuth,
} from "@/components/auth/auth-components";

const initialState = {
  userName: "",
  email: "",
  password: "",
};

function AuthRegister() {
  const [formData, setFormData] = useState(initialState);
  const { isLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  function onSubmit(event) {
    event.preventDefault();
    dispatch(registerUser(formData)).then((data) => {
      if (data?.payload?.success) {
        toast({
          title: data?.payload?.message,
        });
        navigate("/auth/login");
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
        title="Register" 
        subtitle="Create an account to start shopping" 
      />
      
      <form onSubmit={onSubmit} className="space-y-6">
        <AuthInput
          label="User Name"
          icon={User}
          type="text"
          name="userName"
          placeholder="John Doe"
          value={formData.userName}
          onChange={(event) =>
            setFormData({
              ...formData,
              userName: event.target.value,
            })
          }
          required
        />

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
          required
        />

        <AuthButton type="submit" isLoading={isLoading}>
          Register
        </AuthButton>
      </form>

      <SocialAuth />

      <p className="mt-8 text-center text-xs text-slate-400 font-medium">
        Already have an account?{" "}
        <Link
          className="text-[#1a233a] font-bold hover:underline ml-1"
          to="/auth/login"
        >
          Login
        </Link>
      </p>
    </AuthCard>
  );
}

export default AuthRegister;
