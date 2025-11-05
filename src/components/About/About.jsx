
import React from "react";

const About = () => {
  return (
    <div className="about-page">
      {/* ✅ Header */}
      <div className="page-header">
        <h1>About ShopCart</h1>
        <h8>Your favorite online shopping destination</h8>
      </div>

      {/* ✅ About Section */}
      <section className="about-section container">
        <div className="about-wrapper">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=800"
              alt="Shopping Experience"
            />
          </div>

          <div className="about-content">
            <h2>Welcome to ShopCart!</h2>
            <p>
              At <strong>ShopCart</strong>, we bring you an exceptional online
              shopping experience. From fashion to electronics, beauty to home
              essentials — we’ve got everything you need, all in one place!
            </p>

            <p>
              We aim to make your shopping simple, fast, and enjoyable with
              exclusive deals, secure payment options, and lightning-fast
              delivery. Our goal is to be the most trusted and loved e-commerce
              platform for everyone.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <h3>10K+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat-item">
                <h3>5K+</h3>
                <p>Products Sold</p>
              </div>
              <div className="stat-item">
                <h3>4.8★</h3>
                <p>Customer Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Our Mission */}
      <section className="mission-section">
        <div className="container">
          <h2>Our Mission</h2>
          <p>
            To make shopping effortless, affordable, and fun for everyone. We
            believe in empowering our customers through choice, convenience, and
            trust.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
