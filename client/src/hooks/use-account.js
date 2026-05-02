import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "@/store/auth-slice";
import { useLocation, useNavigate } from "react-router-dom";

export function useAccount() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const defaultTab = location.state?.activeTab || "profile";

  const handleLogout = useCallback(() => {
    dispatch(logoutUser());
    navigate("/auth/login");
  }, [dispatch, navigate]);

  return {
    user,
    defaultTab,
    handleLogout,
    navigate
  };
}

