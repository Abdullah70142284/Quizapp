import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/repo";

export function useLoginViewModel() {
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // if already logged in → redirect
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedIn");
    if (loggedInUser) {
      navigate("/home");
    }
  }, [navigate]);

  const handleLogin = async () => {
    try {
      const user = await loginUser(loginIdentifier, password);
      localStorage.setItem("loggedIn", JSON.stringify(user));
      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return {
    loginIdentifier,
    setLoginIdentifier,
    password,
    setPassword,
    handleLogin,
    navigate,
  };
}
