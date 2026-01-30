import React from "react";
import { Twitter, Instagram, Facebook } from "lucide-react";
import "./Footer.css";

function Footer(){
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">

          <div>
            <h3 className="footer-title">ShopBase</h3>
            <p className="footer-text">
              Your one-stop shop for all your shopping needs.
            </p>
          </div>

          <div>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-list">
              <li><a href="/">Home</a></li>
              <li><a href="/categories">Categories</a></li>
              <li><a href="/rate">Rate Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Contact</h3>
            <ul className="footer-list footer-contact">
              <li>Email : support@shopbase.com</li>
              <li>Phone : (555) 123-4567</li>
              <li>Address : Rassmaska Tripoli, Lebanon</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Follow Us</h3>
            <div className="footer-social">
              <a href="#"><Facebook size={24} /></a>
              <a href="#"><Twitter size={24} /></a>
              <a href="#"><Instagram size={24} /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 ShopBase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
