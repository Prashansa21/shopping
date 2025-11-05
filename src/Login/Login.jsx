
import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="login-page container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-dark">Welcome Back!</h1>
        <p className="text-muted">
          Log in to your <span className="text-warning fw-semibold">ShopCart</span> account and continue shopping.
        </p>
      </div>

      <div className="row align-items-center justify-content-center g-4">
        {/* Image side */}
        <div className="col-md-5 d-none d-md-block">
          <img
            src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800"
            alt="Login Illustration"
            className="img-fluid rounded-4 shadow-lg"
          />
        </div>

        {/* Login Form */}
        <div className="col-md-6 col-lg-5">
          <div className="p-4 p-md-5 rounded-4 bg-white shadow-lg border border-light">
            <form>
              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter your password"
                />
              </div>

              {/* Remember me + Forgot password */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input type="checkbox" className="form-check-input" id="remember" />
                  <label htmlFor="remember" className="form-check-label text-muted">
                    Remember me
                  </label>
                </div>
                <Link to="/forgot" className="text-warning fw-semibold text-decoration-none">
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button type="submit" className="btn btn-warning w-100 fw-bold py-2">
                Login
              </button>

              {/* Divider */}
              <div className="text-center my-3 text-muted">— or continue with —</div>

              {/* Social login buttons */}
              <div className="d-flex justify-content-center gap-3">
                <button type="button" className="btn btn-outline-dark w-50">
                  <i className="icofont-google-plus"></i> Google
                </button>
                <button type="button" className="btn btn-outline-primary w-50">
                  <i className="icofont-facebook"></i> Facebook
                </button>
              </div>
            </form>

            {/* Footer */}
            <div className="text-center mt-4">
              <p className="text-muted">
                Don’t have an account?{" "}
                <Link to="/account" className="text-warning fw-semibold text-decoration-none">
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
