import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="py-5 position-relative">
      <div className="container pt-5">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <h1 className="fw-bold display-4">About <span className="text-gradient">LIONIX LLP</span></h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
            We are a team of passionate engineers and visionaries dedicated to building the operational backbone of tomorrow's most successful businesses.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="row g-4 mb-5 pb-5">
          <motion.div 
            className="col-md-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-5 h-100 position-relative overflow-hidden">
              <i className="bi bi-bullseye position-absolute text-primary" style={{ fontSize: '10rem', right: '-20px', bottom: '-20px', opacity: 0.1 }}></i>
              <h3 className="fw-bold mb-4"><i className="bi bi-rocket text-primary me-2"></i> Our Mission</h3>
              <p className="text-muted fs-5">
                To simplify enterprise management by providing intuitive, highly scalable, and secure SaaS solutions that automate complex workflows and foster team productivity.
              </p>
            </div>
          </motion.div>
          <motion.div 
            className="col-md-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-5 h-100 position-relative overflow-hidden bg-gradient-primary text-white">
              <i className="bi bi-eye position-absolute text-white" style={{ fontSize: '10rem', right: '-20px', bottom: '-20px', opacity: 0.1 }}></i>
              <h3 className="fw-bold mb-4 text-white"><i className="bi bi-compass me-2"></i> Our Vision</h3>
              <p className="text-white-50 fs-5">
                To be the global standard for Enterprise Resource Planning, empowering organizations of all sizes to achieve operational excellence without the technical overhead.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Company History / Timeline */}
        <div className="mb-5 pb-5">
          <h2 className="text-center fw-bold mb-5">Our <span className="text-gradient">Journey</span></h2>
          <div className="position-relative">
            {/* Vertical Line */}
            <div className="position-absolute bg-primary" style={{ width: '4px', height: '100%', left: '50%', transform: 'translateX(-50%)', opacity: 0.3 }}></div>
            
            {[
              { year: '2020', title: 'The Beginning', desc: 'LIONIX LLP was founded by a team of 4 engineers in a small garage.' },
              { year: '2022', title: 'First 100 Clients', desc: 'Launched our core ERP module and acquired our first 100 enterprise clients.' },
              { year: '2024', title: 'Global Expansion', desc: 'Opened offices in London and Tokyo, scaling our team to 500+ employees.' },
              { year: '2026', title: 'AI Integration', desc: 'Introduced state-of-the-art AI chatbots and predictive analytics into our platform.' }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className={`row align-items-center mb-5 ${i % 2 === 0 ? 'flex-row-reverse' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="col-md-5">
                  <div className={`glass-card p-4 ${i % 2 === 0 ? 'text-start' : 'text-end'}`}>
                    <h4 className="fw-bold text-primary mb-2">{item.year}</h4>
                    <h5 className="fw-bold mb-3">{item.title}</h5>
                    <p className="text-muted m-0">{item.desc}</p>
                  </div>
                </div>
                <div className="col-md-2 d-flex justify-content-center">
                  <div className="bg-primary rounded-circle border border-4 border-white shadow" style={{ width: '24px', height: '24px', zIndex: 1 }}></div>
                </div>
                <div className="col-md-5"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div className="mb-5">
          <h2 className="text-center fw-bold mb-5">Meet the <span className="text-gradient">Leadership</span></h2>
          <div className="row g-4">
            {[
              { name: 'Sarah Jenkins', role: 'Chief Executive Officer', img: 'https://ui-avatars.com/api/?name=Sarah+Jenkins&background=4F46E5&color=fff&size=150' },
              { name: 'David Chen', role: 'Chief Technology Officer', img: 'https://ui-avatars.com/api/?name=David+Chen&background=06B6D4&color=fff&size=150' },
              { name: 'Elena Rodriguez', role: 'Head of Product', img: 'https://ui-avatars.com/api/?name=Elena+Rodriguez&background=F59E0B&color=fff&size=150' },
              { name: 'Marcus Johnson', role: 'VP of Engineering', img: 'https://ui-avatars.com/api/?name=Marcus+Johnson&background=0F172A&color=fff&size=150' },
            ].map((member, i) => (
              <motion.div 
                key={i} 
                className="col-lg-3 col-md-6"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="glass-card p-4 text-center h-100">
                  <img src={member.img} alt={member.name} className="rounded-circle mb-3 shadow" style={{ width: '100px', height: '100px' }} />
                  <h5 className="fw-bold mb-1">{member.name}</h5>
                  <p className="text-primary small fw-medium mb-3">{member.role}</p>
                  <div className="d-flex justify-content-center gap-2">
                    <a href="#" className="text-muted hover-primary"><i className="bi bi-linkedin"></i></a>
                    <a href="#" className="text-muted hover-primary"><i className="bi bi-twitter"></i></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
