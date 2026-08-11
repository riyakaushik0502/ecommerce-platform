import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      alert("Passwords do not match");
      return;
    }

    console.log(formData);

    /*
      Backend registration will be connected here.

      Example:

      POST http://localhost:8080/api/auth/register
    */

    alert("Registration API will be connected next.");

    navigate("/login");
  };

  return (
    <div className="register-page">

      <div className="register-container">

        <div className="register-header">

          <Link to="/" className="register-logo">
            Shop<span>Ease</span>
          </Link>

          <h1>
            Create your account
          </h1>

          <p>
            Join ShopEase and start shopping today.
          </p>

        </div>

        <form
          className="register-form"
          onSubmit={handleSubmit}
        >

          <div className="register-form-row">

            <div className="register-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>

            <div className="register-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

          </div>

          <div className="register-group">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
            />

          </div>

          <div className="register-group">

            <label>
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              minLength="6"
            />

          </div>

          <label className="terms">

            <input
              type="checkbox"
              required
            />

            <span>
              I agree to the Terms and Conditions
            </span>

          </label>

          <button
            type="submit"
            className="register-button"
          >
            Create Account
          </button>

        </form>

        <p className="register-footer">

          Already have an account?

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;