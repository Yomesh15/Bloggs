import React, { useState } from "react";
import axios from "axios";
import "../css/auth.css";
import { useNavigate } from "react-router-dom";
import Toast from "./Toast";

const Register = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2006/api/register", form);
      setToast({ message: "User Registered Successfully ✅", type: "success" });
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setToast({ message: "Registration Failed ❌", type: "error" });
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
        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>
          <input type="text" name="name" placeholder="Enter your name" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Enter your email" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Enter your password" onChange={handleChange} required />
          <button type="submit">Register</button>
        </form>

        <p className="auth-switch">
          Already have an account?
          <span onClick={() => navigate("/login")}> Login</span>
        </p>
      </div>
    </div>
  );
};

export default Register;