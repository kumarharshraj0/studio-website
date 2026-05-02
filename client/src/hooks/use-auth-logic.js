import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { loginUser, registerUser, forgotPassword, resetPassword } from "@/store/auth-slice";

export function useLogin() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [view, setView] = useState("login");
  const [resetEmail, setResetEmail] = useState("");
  const [otpData, setOtpData] = useState({ otp: "", newPassword: "" });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    dispatch(loginUser(formData)).then((data) => {
      setIsSubmitting(false);
      if (data?.payload?.success) toast({ title: data?.payload?.message });
      else toast({ title: data?.payload?.message, variant: "destructive" });
    });
  };

  const handleForgot = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    dispatch(forgotPassword(resetEmail)).then((data) => {
      setIsSubmitting(false);
      if (data?.payload?.success) {
        toast({ title: "OTP sent to your email" });
        setView("reset");
      } else toast({ title: data?.payload?.message, variant: "destructive" });
    });
  };

  const handleReset = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    dispatch(resetPassword({ email: resetEmail, ...otpData })).then((data) => {
      setIsSubmitting(false);
      if (data?.payload?.success) {
        toast({ title: "Password reset successful" });
        setView("login");
      } else toast({ title: data?.payload?.message, variant: "destructive" });
    });
  };

  return {
    formData, setFormData, isSubmitting, view, setView,
    resetEmail, setResetEmail, otpData, setOtpData,
    handleLogin, handleForgot, handleReset
  };
}

export function useRegister() {
  const [formData, setFormData] = useState({ userName: "", email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleRegister = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    dispatch(registerUser(formData)).then((data) => {
      setIsSubmitting(false);
      if (data?.payload?.success) {
        toast({ title: data?.payload?.message });
        navigate("/auth/login");
      } else toast({ title: data?.payload?.message, variant: "destructive" });
    });
  };

  return { formData, setFormData, isSubmitting, handleRegister };
}
