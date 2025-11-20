import React from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/user/register",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );
      console.log(response.data);
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="auth-body">
      <div className="auth-card">
        <div className="brand">
          <div className="logo" />
          <h1>Foodie</h1>
        </div>
        <div className="auth-title">Welcome back</div>
        <div className="auth-sub">Sign in to continue to your food orders.</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          <div className="form-actions">
            <button className="btn">Sign in</button>
            <Link to="/user/register">
              <button className="btn secondary">Create account</button>
            </Link>
          </div>
        </form>
        <div className="auth-footer">
          <span>Or</span>
          <Link to="/food-partner/login">Partner sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
