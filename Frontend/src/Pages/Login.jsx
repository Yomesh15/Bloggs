import React, { useState } from "react";
import axios from "axios";
import "../css/auth.css";
import { useNavigate } from "react-router-dom";
import Toast from "./Toast";

const Login = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:2006/api/login", form);

      // ✅ Save email
      localStorage.setItem("email", res.data.user.email);

      localStorage.setItem("token", res.data.token);
      
      // ✅ Save role
      localStorage.setItem("role", res.data.user.role);

      setToast({
        message: "Login Successful 🎉",
        type: "success",
      });

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      setToast({ message: "Invalid Credentials ❌", type: "error" });
    }
  };
  return (
    <div className="auth-container">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="auth-card">
        <h2>Welcome Back</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="auth-switch">
          Don’t have an account?
          <span onClick={() => navigate("/register")}> Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;