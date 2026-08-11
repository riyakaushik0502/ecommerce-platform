import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log({
      email,
      password,
    });

    /*
      Backend authentication will be connected here.

      Example:

      POST http://localhost:8080/api/auth/login
    */

    alert("Login API will be connected next.");

    navigate("/");
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        <div className="auth-left">

          <Link to="/" className="auth-logo">
            Shop<span>Ease</span>
          </Link>

          <div className="auth-left-content">

            <h1>
              Welcome
              <br />
              Back!
            </h1>

            <p>
              Login to continue shopping and
              discover amazing products.
            </p>

          </div>

        </div>

        <div className="auth-right">

          <div className="auth-form-container">

            <h2>
              Login to your account
            </h2>

            <p className="auth-subtitle">
              Enter your details below.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="form-group">

                <label>
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

              <div className="form-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

              </div>

              <div className="form-options">

                <label className="remember-me">

                  <input type="checkbox" />

                  <span>
                    Remember me
                  </span>

                </label>

                <button
                  type="button"
                  className="forgot-button"
                  onClick={() =>
                    alert("Password reset coming soon")
                  }
                >
                  Forgot Password?
                </button>

              </div>

              <button
                type="submit"
                className="auth-button"
              >
                Login
              </button>

            </form>

            <p className="auth-footer">

              Don't have an account?

              <Link to="/register">
                Create Account
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;