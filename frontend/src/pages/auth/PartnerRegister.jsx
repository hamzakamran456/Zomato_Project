import React from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/food-partner/register",
        {
          name: businessName,
          contactName,
          phone,
          email,
          password,
          address,
        },
        {
          withCredentials: true,
        }
      );
      console.log(response.data);
      navigate("/create-food");
    } catch (error) {
      console.error("There was an error registering!", error);
    }
  };

  return (
    <div className="auth-body">
      <div className="auth-card partner">
        <div className="brand">
          <div className="logo" />
          <h1>Partner sign up</h1>
        </div>

        <div className="switch-line">
          <div className="muted">Grow your business with our platform.</div>
          <div className="muted">
            Switch:{" "}
            <Link to="/user/register" className="switch">
              User
            </Link>{" "}
            ·{" "}
            <Link to="/food-partner/register" className="switch">
              Food partner
            </Link>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="full-width" noValidate>
          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="businessName">Business name</label>
              <input
                id="businessName"
                name="businessName"
                aria-label="Business name"
                placeholder="Tasty Bites"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                placeholder="+1 555 123 4567"
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="contactName">Contact name</label>
              <input
                id="contactName"
                name="contactName"
                placeholder="Jane Doe"
                autoComplete="name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="business@example.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create password"
                autoComplete="new-password"
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                id="address"
                name="address"
                placeholder="123 Market Street"
                autoComplete="street-address"
              />
            </div>
          </div>

          <div className="helper">
            Full address helps customers find you faster.
          </div>

          <div className="cta-full">
            <button className="btn partner">Create Partner Account</button>
          </div>
        </form>
        <div className="auth-footer">
          <span className="muted">Already a partner?</span>
          <Link to="/food-partner/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default PartnerRegister;
