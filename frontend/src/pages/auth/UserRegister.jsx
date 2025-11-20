import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";

const UserRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/user/register",
        { fullName, email, password },
        { withCredentials: true }
      );

      console.log(response.data);
      alert("Registration successful!");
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

        <div className="auth-title">Create your account</div>
        <div className="auth-sub">
          Register as a food consumer to order delicious meals.
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="given-name"
              placeholder="Jane Doe"
              required
            />
          </div>

          <div className="form-group">
            <label>Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@mail.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="form-actions">
            <button className="btn" type="submit">
              Create account
            </button>
            <Link
              to="/user/login"
              className="btn secondary"
              style={{ textDecoration: "none" }}
            >
              Sign in
            </Link>
          </div>
        </form>

        <div className="auth-footer">
          <span>Or</span>
          <Link to="/food-partner/register">Register as food partner</Link>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
