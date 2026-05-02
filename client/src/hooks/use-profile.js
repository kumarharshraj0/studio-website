import { useState } from "react";
import { useSelector } from "react-redux";

export function useProfile() {
  const [activeTab, setActiveTab] = useState("orders");
  const { user } = useSelector((state) => state.auth);

  return {
    user,
    activeTab,
    setActiveTab,
  };
}
