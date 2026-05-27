import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ThreeBackground from '../../components/common/ThreeBackground';

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Parallax effect calculations
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Normalize mouse position from -1 to 1
    const x = (clientX / innerWidth) * 2 - 1;
    const y = (clientY / innerHeight) * 2 - 1;
    
    setMousePosition({ x, y });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="home-container bg-dark text-light overflow-hidden" onMouseMove={handleMouseMove}>
      
      {/* Background Animated Gradient Mesh */}
      <div className="position-absolute w-100 h-100 overflow-hidden" style={{ zIndex: 0, opacity: 0.4 }}>
        <motion.div 
          animate={{
            x: mousePosition.x * 30,
            y: mousePosition.y * 30,
          }}
          className="position-absolute top-0 end-0 bg-primary rounded-circle" 
          style={{ width: '600px', height: '600px', filter: 'blur(120px)', opacity: 0.3, transform: 'translate(30%, -20%)' }}
        />
        <motion.div 
          animate={{
            x: mousePosition.x * -40,
            y: mousePosition.y * -40,
          }}
          className="position-absolute bottom-0 start-0 bg-info rounded-circle" 
          style={{ width: '500px', height: '500px', filter: 'blur(120px)', opacity: 0.3, transform: 'translate(-20%, 30%)' }}
        />
      </div>

      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center min-vh-100 position-relative pt-5 pb-5">
        <ThreeBackground />
        <div className="container position-relative z-1 pt-4">
          <div className="row align-items-center g-5">
            {/* Left Content */}
            <motion.div 
              className="col-lg-6 text-center text-lg-start"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 0.6, delay: 0.1, type: "spring", stiffness: 200 }}
                className="mb-4"
              >
                <span className="badge bg-secondary bg-opacity-25 text-primary border border-primary border-opacity-25 rounded-pill px-3 py-2 fw-medium tracking-wider text-uppercase small shadow-sm">
                  <i className="bi bi-stars me-1"></i> Next-Gen Enterprise Solution
                </span>
              </motion.div>
              
              <div className="mb-4">
                <div style={{ overflow: 'hidden' }}>
                  <motion.h1 
                    initial={{ y: "100%" }} 
                    animate={{ y: 0 }} 
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    className="display-3 fw-bolder lh-sm text-white m-0"
                  >
                    The Future of
                  </motion.h1>
                </div>
                <div style={{ overflow: 'hidden', paddingBottom: '10px' }}>
                  <motion.h1 
                    initial={{ y: "100%" }} 
                    animate={{ y: 0 }} 
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
                    className="display-3 fw-bolder lh-sm text-white m-0"
                  >
                    <span className="text-gradient">LIONIX LLP</span> Solutions
                  </motion.h1>
                </div>
              </div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                className="lead text-white mb-5 fw-normal" 
                style={{ maxWidth: '90%', fontSize: '1.15rem', lineHeight: '1.8' }}
              >
                Elevate your business with our state-of-the-art SaaS platform. Seamlessly manage employees, attendance, payroll, and scaling infrastructure with our all-in-one ERP system.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                className="d-flex gap-3 flex-column flex-sm-row justify-content-center justify-content-lg-start"
              >
                <Link to="/login" className="btn btn-primary btn-lg rounded-pill px-5 py-3 shadow-lg d-flex align-items-center justify-content-center gap-2 fw-bold">
                  Get Started <i className="bi bi-arrow-right"></i>
                </Link>
                <Link to="/services" className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 d-flex align-items-center justify-content-center gap-2 fw-bold">
                  Explore Features
                </Link>
              </motion.div>

              <motion.div variants={itemVariants} className="mt-5 pt-3 d-flex align-items-center justify-content-center justify-content-lg-start gap-4 opacity-75">
                <div className="text-center text-lg-start">
                  <h3 className="fw-bold m-0 text-white">500+</h3>
                  <small className="text-secondary text-uppercase tracking-wider" style={{fontSize: '0.75rem'}}>Enterprises</small>
                </div>
                <div className="border-start border-secondary h-100 mx-1"></div>
                <div className="text-center text-lg-start">
                  <h3 className="fw-bold m-0 text-white">99.9%</h3>
                  <small className="text-secondary text-uppercase tracking-wider" style={{fontSize: '0.75rem'}}>Uptime</small>
                </div>
                <div className="border-start border-secondary h-100 mx-1"></div>
                <div className="text-center text-lg-start">
                  <h3 className="fw-bold m-0 text-white">24/7</h3>
                  <small className="text-secondary text-uppercase tracking-wider" style={{fontSize: '0.75rem'}}>Support</small>
                </div>
              </motion.div>
            </motion.div>

            {/* Right 3D Interactive Mockup */}
            <motion.div 
              className="col-lg-6 d-none d-lg-block position-relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2 }}
              style={{ perspective: "1200px" }}
            >
              <motion.div 
                animate={{
                  rotateY: mousePosition.x * 15 - 15,
                  rotateX: mousePosition.y * -15 + 10,
                }}
                transition={{ type: "spring", stiffness: 75, damping: 15, mass: 1 }}
                className="position-relative mx-auto w-100 h-100"
                style={{ 
                  transformStyle: "preserve-3d",
                  minHeight: '500px'
                }}
              >
                {/* Main Glass Panel (Dashboard Base) */}
                <div 
                  className="position-absolute top-50 start-50 translate-middle w-100 p-2 rounded-4 shadow-lg border border-secondary border-opacity-50"
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(20px)',
                    transform: 'translateZ(-50px)',
                  }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="LIONIX LLP Dashboard" 
                    className="img-fluid rounded-3 opacity-75 w-100"
                    style={{ objectFit: 'cover', height: '320px', mixBlendMode: 'luminosity' }}
                  />
                </div>

                {/* Main Dashboard Screen (Floating above base) */}
                <div 
                  className="position-absolute top-50 start-50 translate-middle w-100 p-1 rounded-4 shadow-lg border border-secondary border-opacity-25"
                  style={{ 
                    background: 'rgba(20, 20, 20, 0.6)',
                    backdropFilter: 'blur(10px)',
                    transform: 'translateZ(20px)',
                  }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="LIONIX LLP Dashboard UI" 
                    className="img-fluid rounded-4 w-100"
                    style={{ objectFit: 'cover', height: '350px' }}
                  />
                </div>

                {/* 3D Floating Elements */}
                {/* Element 1: Growth Stats */}
                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="position-absolute bg-dark bg-opacity-75 border border-primary border-opacity-50 rounded-4 p-3 shadow-lg d-flex align-items-center gap-3 backdrop-blur"
                  style={{ 
                    bottom: '10%', 
                    left: '-10%', 
                    transform: 'translateZ(100px)',
                    width: '200px'
                  }}
                >
                  <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center shadow" style={{ width: '45px', height: '45px' }}>
                    <i className="bi bi-graph-up-arrow text-white fs-5"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold m-0 text-white">+24%</h5>
                    <small className="text-secondary" style={{fontSize: '0.75rem'}}>Revenue Growth</small>
                  </div>
                </motion.div>

                {/* Element 2: Active Users */}
                <motion.div 
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="position-absolute bg-dark bg-opacity-75 border border-info border-opacity-50 rounded-4 p-3 shadow-lg d-flex align-items-center gap-3 backdrop-blur"
                  style={{ 
                    top: '15%', 
                    right: '-5%', 
                    transform: 'translateZ(140px)',
                    width: '210px'
                  }}
                >
                  <div className="bg-info rounded-circle d-flex align-items-center justify-content-center shadow" style={{ width: '45px', height: '45px' }}>
                    <i className="bi bi-people-fill text-dark fs-5"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold m-0 text-white">4,289</h5>
                    <small className="text-secondary" style={{fontSize: '0.75rem'}}>Active Employees</small>
                  </div>
                </motion.div>

                {/* Element 3: Security Badge */}
                <motion.div 
                  animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  className="position-absolute bg-dark bg-opacity-75 border border-success border-opacity-50 rounded-circle shadow-lg d-flex align-items-center justify-content-center backdrop-blur"
                  style={{ 
                    bottom: '30%', 
                    right: '-12%', 
                    transform: 'translateZ(80px)',
                    width: '70px',
                    height: '70px'
                  }}
                >
                  <i className="bi bi-shield-check text-success fs-2"></i>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-5 position-relative z-1 border-top border-secondary border-opacity-25">
        <div className="container py-5">
          <div className="text-center mb-5 pb-3">
            <h2 className="fw-bold display-5 mb-3 text-white">Our Core <span className="text-gradient">Modules</span></h2>
            <p className="text-white lead mx-auto" style={{maxWidth: '600px'}}>Everything you need to manage your enterprise effectively, built into one seamless unified platform.</p>
          </div>
          <div className="row g-4">
            {[
              { icon: 'bi-people', title: 'HR Management', desc: 'Manage your workforce efficiently with complete lifecycle tracking.' },
              { icon: 'bi-calendar-check', title: 'Attendance', desc: 'Real-time biometric and location-based attendance reporting.' },
              { icon: 'bi-cash-coin', title: 'Payroll', desc: 'Automated salary calculations, taxes, and direct deposit.' },
              { icon: 'bi-box-seam', title: 'Inventory', desc: 'Advanced tracking for stock, assets, and supply chains.' },
              { icon: 'bi-camera-video', title: 'Meetings', desc: 'Integrated virtual meetings with Zoom and MS Teams.' },
              { icon: 'bi-ticket-detailed', title: 'Support Tickets', desc: 'Robust internal IT and HR helpdesk ticketing system.' }
            ].map((service, index) => (
              <motion.div 
                key={index} 
                className="col-lg-4 col-md-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-secondary bg-opacity-10 border border-secondary border-opacity-25 p-4 rounded-4 h-100 transition hover-primary shadow-sm" style={{ cursor: 'default' }}>
                  <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-4 mb-4" style={{ width: '65px', height: '65px' }}>
                    <i className={`bi ${service.icon} fs-2`}></i>
                  </div>
                  <h4 className="fw-bold mb-3 text-white">{service.title}</h4>
                  <p className="text-white mb-0 lh-lg">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 mb-5 position-relative z-1">
        <div className="container mb-5">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary bg-opacity-10 border border-primary border-opacity-25 p-5 rounded-4 text-center position-relative overflow-hidden shadow-lg"
          >
            <div className="position-relative z-1 py-4">
              <h2 className="fw-bolder display-5 mb-4 text-white">Ready to Transform Your Business?</h2>
              <p className="lead text-white mb-5 mx-auto" style={{maxWidth: '600px'}}>Join thousands of forward-thinking enterprises already using our platform to scale their operations globally.</p>
              <div className="d-flex justify-content-center gap-3">
                <Link to="/contact" className="btn btn-primary btn-lg rounded-pill px-5 py-3 fw-bold shadow-lg">Contact Sales</Link>
                <Link to="/login" className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 fw-bold">Sign In</Link>
              </div>
            </div>
            {/* Decoration */}
            <div className="position-absolute top-50 start-50 translate-middle w-100 h-100" style={{ background: 'radial-gradient(circle, rgba(13,110,253,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: 0 }}></div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
