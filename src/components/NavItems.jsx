
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/images/logo/logo.png"

const Navitems = () => {
  const [menuToggle, setMenuToggle] = useState(false);
  const [socialToggle, setSocialToggle] = useState(false);
  const [headerFixed, setHeaderFixed] = useState(false);

  // Add scroll event listener
    useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 200) {
      setHeaderFixed(true);
    } else {
      setHeaderFixed(false);
    }
  };
  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <header className={`header-section style-4 ${headerFixed ? "header-fixed fadeInUp" : "" }`}>
      {/* Header Top Start */}
      <div className={`header-top d-md-none ${socialToggle ? "open" : ""}`}>
        <div className="container">
          <div className="header-top-area">
            <Link to="/signup" className="lab-btn me-3"> <span>Create Account</span> </Link>
            <Link to="/login">Log In</Link>
          </div>
        </div>
      </div>

      {/* Header Bottom */}
      <div className="header-bottom">
        <div className="container">
          <div className="header-wrapper">
            <div className="logo-search-active">
              {/* Logo */}
              <div className="logo">
                <Link to="/">
                  <img src={logo} alt="Logo" />
                </Link>
              </div>

              {/* Menu Area */}
              <div className="menu-area">
                <div className="menu">
                  <ul className={`lab-ul ${menuToggle ? "active" : ""}`}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sign In & Log In */}
            <div className="auth-Link d-none d-md-flex">
              <Link to="/Account" className="lab-btn me-4" >Create Account</Link>
              <Link to="/Login"className="lab-btn me-4" >Log In</Link>
            </div>

            {/* Menu Toggler (for mobile) */}
            <div onClick={() => setMenuToggle(!menuToggle)} className={`header-bar d-lg-none ${menuToggle ?
               "active" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
              </div>

               <div className="ellepsis-bar d-md-none"
                onClick={() => setSocialToggle(!socialToggle)}>
                <i class="icofont-info-square"></i>

              </div>
            </div>
          </div>
        </div>
    </header>
  );
};

export default Navitems;
