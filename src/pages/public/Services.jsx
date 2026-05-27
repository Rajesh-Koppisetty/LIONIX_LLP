import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { servicesList } from '../../utils/servicesData';

const Services = () => {
  return (
    <div className="py-5 position-relative overflow-hidden min-vh-100">
      {/* Background decorations */}
      <div className="position-absolute top-0 start-50 translate-middle-x bg-primary rounded-circle" style={{ width: '800px', height: '800px', filter: 'blur(200px)', opacity: 0.1, zIndex: -1 }}></div>

      <div className="container pt-5">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <h1 className="fw-bold display-4">Our <span className="text-gradient">Services</span></h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>
            We provide state-of-the-art technological solutions to empower LIONIX LLP, driving growth and operational efficiency.
          </p>
        </motion.div>

        <div className="row g-4">
          {servicesList.map((service, index) => (
            <motion.div 
              key={service.id} 
              className="col-lg-4 col-md-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="glass-card p-4 h-100 d-flex flex-column text-center group">
                <div className="d-inline-flex align-items-center justify-content-center mx-auto bg-gradient-primary rounded-circle mb-4" style={{ width: '70px', height: '70px' }}>
                  <i className={`bi ${service.icon} text-white fs-2`}></i>
                </div>
                <h4 className="fw-bold mb-3">{service.title}</h4>
                <p className="text-muted flex-grow-1">{service.desc}</p>
                <Link to={`/services/${service.id}`} className="btn btn-link text-decoration-none mt-3 fw-bold text-primary">
                  Learn More <i className="bi bi-arrow-right ms-1"></i>
                </Link>
              </div>
            </motion.div>
          ))}
          
          {/* CTA Card for custom solutions */}
          <motion.div 
            className="col-lg-8 mx-auto mt-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card p-5 bg-gradient-primary text-white text-center position-relative overflow-hidden">
              <div className="position-relative z-1">
                <h3 className="fw-bold mb-3">Need a Custom Solution?</h3>
                <p className="mb-4 text-white-50">Our engineering team can build bespoke software tailored specifically to your unique LIONIX LLP requirements.</p>
                <Link to="/contact" className="btn btn-light btn-lg fw-bold px-4 text-primary rounded-pill shadow">
                  Contact Our Experts
                </Link>
              </div>
              <i className="bi bi-code-slash position-absolute" style={{ fontSize: '15rem', right: '-20px', bottom: '-50px', opacity: 0.1, transform: 'rotate(-15deg)' }}></i>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Services;
