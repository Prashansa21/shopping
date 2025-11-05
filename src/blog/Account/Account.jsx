
import React from "react";
import { Link } from "react-router-dom";

const Account = () => {
  return (
    <div className="account-page container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h4 className="fw-bold text-dark">Create Your Account</h4>
        <p className="text-muted">
          Join <span className="text-warning fw-semibold">ShopCart</span> and start your shopping journey today!
        </p>
      </div>

      <div className="row align-items-center justify-content-center g-4">
        {/* Image side */}
        <div className="col-md-5 d-none d-md-block">
          <img
            src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800"
            alt="Create Account"
            className="img-fluid rounded-4 shadow-lg"
          />
        </div>

        {/* Form side */}
        <div className="col-md-6 col-lg-5">
          <div className="p-4 p-md-5 rounded-4 bg-white shadow-lg border border-light">
            <form>
              {/* Full Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your full name"
                />
              </div>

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
                  placeholder="Enter password"
                />
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Re-enter password"
                />
              </div>

              {/* Button */}
              <button type="submit" className="btn btn-warning w-100 fw-bold py-2">
                Create Account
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
                Already have an account?{" "}
                <Link to="/login" className="text-warning fw-semibold text-decoration-none">
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
