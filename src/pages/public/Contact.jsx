import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: 'Sales Inquiry',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setSubmitSuccess(false);

    try {
      const response = await fetch('http://localhost:8080/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || 'Failed to send message.');
      }

      setSubmitSuccess(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        subject: 'Sales Inquiry',
        message: ''
      });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (err) {
      setErrorMsg(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-5 position-relative overflow-hidden">
      <div className="container pt-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <h1 className="fw-bold display-4 text-white">Get in <span className="text-gradient">Touch</span></h1>
          <p className="lead text-white mx-auto" style={{ maxWidth: '600px' }}>
            Have a question or want to explore our enterprise solutions? Our team is ready to assist you 24/7.
          </p>
        </motion.div>

        <div className="row g-5 mb-5">
          {/* Contact Form */}
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card p-4 p-md-5 h-100">
              <h3 className="fw-bold mb-4 text-white">Send us a Message</h3>
              
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    exit={{ opacity: 0, height: 0 }}
                    className="alert alert-success bg-success bg-opacity-10 border-success text-success d-flex align-items-center gap-2 mb-4"
                  >
                    <i className="bi bi-check-circle-fill"></i>
                    Your message has been sent successfully! We will get back to you soon.
                  </motion.div>
                )}
                {errorMsg && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    exit={{ opacity: 0, height: 0 }}
                    className="alert alert-danger bg-danger bg-opacity-10 border-danger text-danger d-flex align-items-center gap-2 mb-4"
                  >
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    {errorMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label text-white small fw-bold">First Name *</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="form-control border-secondary bg-dark text-light" placeholder="John" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-white small fw-bold">Last Name *</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="form-control border-secondary bg-dark text-light" placeholder="Doe" required />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label text-white small fw-bold">Email Address *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="form-control border-secondary bg-dark text-light" placeholder="john@company.com" required />
                </div>
                <div className="mb-3">
                  <label className="form-label text-white small fw-bold">Subject *</label>
                  <select name="subject" value={formData.subject} onChange={handleInputChange} className="form-select border-secondary bg-dark text-light">
                    <option value="Sales Inquiry">Sales Inquiry</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Billing Question">Billing Question</option>
                    <option value="Partnership">Partnership</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="form-label text-white small fw-bold">Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleInputChange} className="form-control border-secondary bg-dark text-light" rows="5" placeholder="How can we help you?" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-bold d-flex align-items-center justify-content-center gap-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <><span className="spinner-border spinner-border-sm"></span> Sending...</>
                  ) : (
                    <>Send Message <i className="bi bi-send"></i></>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="d-flex flex-column h-100 gap-4">
              {/* Office Info Cards */}
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="glass-card p-4 h-100 border border-secondary border-opacity-25 bg-secondary bg-opacity-10">
                    <div className="d-inline-flex bg-primary bg-opacity-10 text-primary p-3 rounded mb-3">
                      <i className="bi bi-geo-alt fs-4"></i>
                    </div>
                    <h5 className="fw-bold text-white">Headquarters</h5>
                    <p className="text-white small m-0 lh-lg">123 LIONIX LLP Way<br/>Tech District<br/>San Francisco, CA 94105</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="glass-card p-4 h-100 border border-secondary border-opacity-25 bg-secondary bg-opacity-10">
                    <div className="d-inline-flex bg-info bg-opacity-10 text-info p-3 rounded mb-3">
                      <i className="bi bi-telephone fs-4"></i>
                    </div>
                    <h5 className="fw-bold text-white">Contact Info</h5>
                    <p className="text-white small m-0 mb-2"><strong className="text-white">Sales:</strong> +1 (800) 123-4567</p>
                    <p className="text-white small m-0 mb-2"><strong className="text-white">Support:</strong> +1 (800) 987-6543</p>
                    <p className="text-white small m-0"><strong className="text-white">Email:</strong> hello@lionixllp.com</p>
                  </div>
                </div>
              </div>

              {/* Live Support CTA */}
              <div className="glass-card p-4 bg-primary bg-opacity-10 border border-primary border-opacity-25 d-flex align-items-center justify-content-between flex-wrap gap-3">
                <div>
                  <h5 className="fw-bold mb-1 text-white">Need immediate help?</h5>
                  <p className="text-white m-0 small">Our support agents are online 24/7.</p>
                </div>
                <button className="btn btn-primary fw-bold px-4 rounded-pill">Chat Now</button>
              </div>

              {/* Google Maps Embed */}
              <div className="glass-card p-1 flex-grow-1 position-relative overflow-hidden border border-secondary border-opacity-25" style={{ minHeight: '300px' }}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.144356983354!2d77.58839417539228!3d13.026477787293954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1784e3375b1f%3A0xe9c6796c9c11781!2sLIONIX%20LLP!5e0!3m2!1sen!2sin!4v1779258580847!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '300px' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="LIONIX LLP Location"
                  className="rounded w-100 h-100"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
