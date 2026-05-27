import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="glass-nav py-5 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h4 className="fw-bold text-gradient mb-3">LIONIX LLP</h4>
            <p className="text-muted">Delivering state-of-the-art SaaS solutions and ERP portals with modern, scalable architectures for tomorrow's businesses.</p>
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-muted fs-4 hover-primary"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-muted fs-4 hover-primary"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-muted fs-4 hover-primary"><i className="bi bi-github"></i></a>
              <a href="#" className="text-muted fs-4 hover-primary"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <h5 className="mb-3">Company</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/about" className="text-decoration-none text-muted">About Us</Link></li>
              <li><Link to="/careers" className="text-decoration-none text-muted">Careers</Link></li>
              <li><Link to="/blog" className="text-decoration-none text-muted">Blog</Link></li>
              <li><Link to="/contact" className="text-decoration-none text-muted">Contact</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-6">
            <h5 className="mb-3">Services</h5>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><Link to="/services" className="text-decoration-none text-muted">Web Development</Link></li>
              <li><Link to="/services" className="text-decoration-none text-muted">App Development</Link></li>
              <li><Link to="/services" className="text-decoration-none text-muted">ERP Solutions</Link></li>
              <li><Link to="/services" className="text-decoration-none text-muted">AI Solutions</Link></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-6">
            <h5 className="mb-3">Newsletter</h5>
            <p className="text-muted">Subscribe to our newsletter for the latest updates.</p>
            <form className="d-flex gap-2">
              <input type="email" className="form-control" placeholder="Email address" required />
              <button type="submit" className="custom-btn">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="border-top mt-4 pt-4 text-center text-muted">
          <p className="mb-0">&copy; {new Date().getFullYear()} LIONIX LLP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
