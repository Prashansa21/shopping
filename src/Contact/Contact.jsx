import React from "react";

const Contact = () => {
  return (
    <div className="contact-page container py-5">
      {/* Header Section */}
      <div className="text-center mb-7">
        <h2 className="fw-bold">Contact Us</h2>
        <p className="text-muted">
          Have questions? We're here to help. Reach out to us anytime!
        </p>
      </div>

      {/* Contact Info Section */}
      <div className="row g-4 mb-5">
        <div className="col-md-4 text-center">
          <div className="p-4 shadow rounded-3 bg-white">
            <i className="icofont-phone fs-2 text-warning"></i>
            <h5 className="mt-3">Call Us</h5>
            <p className="text-muted">+91 98765 43210</p>
          </div>
        </div>

        <div className="col-md-4 text-center">
          <div className="p-4 shadow rounded-3 bg-white">
            <i className="icofont-email fs-2 text-warning"></i>
            <h5 className="mt-3">Email</h5>
            <p className="text-muted">support@shopcart.com</p>
          </div>
        </div>

        <div className="col-md-4 text-center">
          <div className="p-4 shadow rounded-3 bg-white">
            <i className="icofont-google-map fs-2 text-warning"></i>
            <h5 className="mt-3">Visit Us</h5>
            <p className="text-muted">123 Market Street, New Delhi, India</p>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="row">
        <div className="col-md-6 mb-4">
          <img
            src="https://images.unsplash.com/photo-1525182008055-f88b95ff7980?w=800"
            alt="Contact Us"
            className="img-fluid rounded-4 shadow"
          />
        </div>

        <div className="col-md-6">
          <form className="p-4 shadow rounded-4 bg-white">
            <h4 className="fw-bold mb-4">Send a Message</h4>
            <div className="mb-3">
              <label className="form-label">Your Name</label>
              <input type="text" className="form-control" placeholder="John Doe" />
            </div>

            <div className="mb-3">
              <label className="form-label">Your Email</label>
              <input type="email" className="form-control" placeholder="john@example.com" />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-warning w-100 fw-bold">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Google Map Section */}
      <div className="mt-5">
        <iframe
          title="ShopCart Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14013.010157745946!2d77.2090212!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2e1d038c1a5%3A0x3e9cb5c9b9c5b81!2sConnaught%20Place%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1688455653496!5m2!1sen!2sin"
          width="100%"
          height="300"
          allowFullScreen=""
          loading="lazy"
          className="rounded-4 shadow-sm border-0"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
