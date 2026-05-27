import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { servicesList } from '../../utils/servicesData';

const ServiceDetail = () => {
  const { id } = useParams();
  const serviceId = parseInt(id, 10);
  const service = servicesList.find((s) => s.id === serviceId);

  // If service ID is invalid, display error state
  if (!service) {
    return (
      <div className="container py-5 min-vh-100 d-flex flex-column align-items-center justify-content-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-5 max-w-500"
        >
          <div className="text-danger mb-4">
            <i className="bi bi-exclamation-triangle display-1"></i>
          </div>
          <h2 className="fw-bold mb-3">Service Not Found</h2>
          <p className="text-muted mb-4">
            The service module you are looking for does not exist or has been relocated.
          </p>
          <Link to="/services" className="btn btn-primary rounded-pill px-4 py-2 shadow-sm">
            <i className="bi bi-arrow-left me-2"></i> Back to Services
          </Link>
        </motion.div>
      </div>
    );
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="py-5 position-relative overflow-hidden min-vh-100">
      {/* Background radial gradient nebula for modern layout depth */}
      <div 
        className="position-absolute top-0 start-50 translate-middle-x bg-primary rounded-circle" 
        style={{ width: '800px', height: '800px', filter: 'blur(220px)', opacity: 0.08, zIndex: -1 }}
      ></div>

      <div className="container pt-4">
        {/* Navigation Breadcrumb & Back button */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-5"
        >
          <Link to="/services" className="text-decoration-none text-muted hover-primary fw-bold d-inline-flex align-items-center gap-2">
            <i className="bi bi-arrow-left"></i> Back to Services
          </Link>
        </motion.div>

        {/* Hero Header */}
        <div className="row g-5 align-items-center mb-5">
          <div className="col-lg-7">
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3 py-2 fw-medium text-uppercase mb-3">
                <i className="bi bi-shield-check me-1"></i> Core Capability
              </span>
              <h1 className="fw-bold display-4 mb-4 text-gradient">{service.title}</h1>
              <p className="lead text-muted lh-lg mb-0" style={{ fontSize: '1.2rem' }}>
                {service.longDesc}
              </p>
            </motion.div>
          </div>
          
          <div className="col-lg-5 text-center text-lg-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
              className="d-inline-flex align-items-center justify-content-center bg-gradient-primary rounded-circle shadow-lg"
              style={{ width: '160px', height: '160px' }}
            >
              <i className={`bi ${service.icon} text-white`} style={{ fontSize: '4.5rem' }}></i>
            </motion.div>
          </div>
        </div>

        {/* Features list & Tech stack */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="row g-5 mt-3"
        >
          {/* Key Capabilities Card */}
          <motion.div variants={itemVariants} className="col-lg-6">
            <div className="glass-card p-5 h-100 shadow-sm">
              <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-check2-circle text-primary"></i> Key Capabilities
              </h3>
              <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                {service.features.map((feature, i) => (
                  <li key={i} className="d-flex align-items-start gap-3">
                    <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center mt-1" style={{ minWidth: '24px', height: '24px' }}>
                      <i className="bi bi-check-lg" style={{ fontSize: '0.85rem' }}></i>
                    </div>
                    <span className="text-muted" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Tech Stack & Business Value */}
          <motion.div variants={itemVariants} className="col-lg-6">
            <div className="d-flex flex-column gap-4 h-100">
              
              {/* Tech Stack Card */}
              <div className="glass-card p-5 shadow-sm">
                <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
                  <i className="bi bi-braces text-secondary"></i> Built With
                </h3>
                <div className="d-flex flex-wrap gap-2">
                  {service.techStack.map((tech, i) => (
                    <span 
                      key={i} 
                      className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25 rounded-pill px-3 py-2 fw-medium shadow-sm transition hover-primary"
                      style={{ cursor: 'default' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Value proposition Card */}
              <div className="glass-card p-5 shadow-sm flex-grow-1 d-flex flex-column justify-content-center">
                <h4 className="fw-bold mb-3 d-flex align-items-center gap-2 text-gradient">
                  <i className="bi bi-lightning-charge"></i> Business Value
                </h4>
                <p className="text-muted lh-lg mb-0" style={{ fontSize: '1.05rem', fontStyle: 'italic' }}>
                  "{service.benefits}"
                </p>
              </div>

            </div>
          </motion.div>
        </motion.div>

        {/* CTA Card for Inquiry */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 pt-4 text-center"
        >
          <div className="glass-card p-5 bg-gradient-primary text-white position-relative overflow-hidden shadow-lg">
            <div className="position-relative z-1 py-3">
              <h2 className="fw-bolder mb-3">Integrate {service.title} Into Your Workflow</h2>
              <p className="lead mb-4 text-white-50 mx-auto" style={{ maxWidth: '600px' }}>
                Contact our support and engineering teams to deploy this module on your local LIONIX LLP server instance.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link 
                  to={`/contact?service=${encodeURIComponent(service.title)}`} 
                  className="btn btn-light btn-lg rounded-pill px-5 py-3 fw-bold text-primary shadow"
                >
                  Request Integration
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg rounded-pill px-4 py-3 fw-bold">
                  Contact Sales
                </Link>
              </div>
            </div>
            {/* Embedded BG Icon for visual depth */}
            <i 
              className={`bi ${service.icon} position-absolute`} 
              style={{ fontSize: '18rem', right: '-40px', bottom: '-80px', opacity: 0.08, transform: 'rotate(-10deg)', pointerEvents: 'none' }}
            ></i>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServiceDetail;
