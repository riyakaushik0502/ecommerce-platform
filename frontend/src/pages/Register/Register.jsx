import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");


  // Handle input

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };


  // Register

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setSuccess("");


    // Validation

    if (!formData.firstName.trim()) {
      setError("Please enter your first name.");
      return;
    }

    if (!formData.lastName.trim()) {
      setError("Please enter your last name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!formData.password) {
      setError("Please enter a password.");
      return;
    }

    if (formData.password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      );
      return;
    }


    setLoading(true);


    try {

      const response = await fetch(
        "http://localhost:8082/users/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim(),
            password: formData.password,
            phone: formData.phone.trim(),
            gender: formData.gender,
            role: "USER",
            active: true,
          }),
        }
      );


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Registration failed. Please try again."
        );

      }


      console.log("Registration response:", data);


      setSuccess(
        "Account created successfully! Redirecting to login..."
      );


      // Go to login

      setTimeout(() => {
        navigate("/login");
      }, 1200);


    } catch (error) {

      console.error(
        "Registration error:",
        error
      );

      setError(
        error.message ||
        "Unable to create account."
      );

    } finally {

      setLoading(false);

    }
  };


  // Close

  const handleClose = () => {
    navigate("/");
  };


  return (

    <div className="register-page">

      <div className="register-card">


        {/* Close Button */}

        <button
          type="button"
          className="close-button"
          onClick={handleClose}
          aria-label="Close registration"
        >
          ×
        </button>


        {/* Header */}

        <div className="register-header">

          <div className="register-logo">
            S
          </div>

          <h1>
            Create Account
          </h1>

          <p>
            Join ShopEase and start shopping
          </p>

        </div>


        {/* Form */}

        <form
          className="register-form"
          onSubmit={handleSubmit}
        >


          {/* Name */}

          <div className="form-row">

            <div className="form-group">

              <label htmlFor="firstName">
                First Name
              </label>

              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
              />

            </div>


            <div className="form-group">

              <label htmlFor="lastName">
                Last Name
              </label>

              <input
                id="lastName"
                type="text"
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
              />

            </div>

          </div>


          {/* Email */}

          <div className="form-group">

            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />

          </div>


          {/* Password */}

          <div className="form-group">

            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
            />

          </div>


          {/* Phone */}

          <div className="form-group">

            <label htmlFor="phone">
              Phone Number
              <span className="optional">
                Optional
              </span>
            </label>

            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
            />

          </div>


          {/* Gender */}

          <div className="form-group">

            <label htmlFor="gender">
              Gender
              <span className="optional">
                Optional
              </span>
            </label>

            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >

              <option value="">
                Select gender
              </option>

              <option value="Male">
                Male
              </option>

              <option value="Female">
                Female
              </option>

              <option value="Other">
                Other
              </option>

            </select>

          </div>


          {/* Error */}

          {error && (

            <div className="form-message error-message">
              ⚠️ {error}
            </div>

          )}


          {/* Success */}

          {success && (

            <div className="form-message success-message">
              ✓ {success}
            </div>

          )}


          {/* Register Button */}

          <button
            type="submit"
            className="register-button"
            disabled={loading}
          >

            {loading ? (
              <>
                <span className="button-spinner"></span>
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}

          </button>

        </form>


        {/* Footer */}

        <div className="register-footer">

          <span>
            Already have an account?
          </span>

          <Link to="/login">
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;