import React from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/food-partner/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );
      console.log(response.data);
      navigate("/create-food");
    } catch (error) {
      console.error("There was an error logging!", error);
    }
  };

  return (
    <div className="auth-body">
      <div className="auth-card partner">
        <div className="brand">
          <div className="logo" />
          <h1>Partner</h1>
        </div>
        <div className="auth-title">Partner sign in</div>
        <div className="auth-sub">
          Access your partner dashboard and orders.
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="business@example.com"
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
            />
          </div>

          <div className="form-actions">
            <button className="btn partner" type="submit">
              Sign in
            </button>
            <Link to="/food-partner/register">
              <button className="btn secondary">Create account</button>
            </Link>
          </div>
        </form>
        <div className="auth-footer">
          <span>Or</span>
          <Link to="/user/login">Sign in as user</Link>
        </div>
      </div>
    </div>
  );
};

export default PartnerLogin;
