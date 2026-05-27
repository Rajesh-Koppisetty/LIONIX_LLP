import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Technology', 'Business', 'Company News', 'Engineering'];

  const posts = [
    { id: 1, title: 'The Future of AI in Enterprise Software', category: 'Technology', date: 'May 15, 2026', read: '5 min read', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', featured: true },
    { id: 2, title: 'Scaling Your Startup with Cloud Infrastructure', category: 'Engineering', date: 'May 10, 2026', read: '7 min read', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 3, title: 'Q2 Financials and Company Growth', category: 'Company News', date: 'May 02, 2026', read: '3 min read', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 4, title: 'Building a Remote-First Culture', category: 'Business', date: 'April 28, 2026', read: '6 min read', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 5, title: 'Understanding Zero-Trust Security', category: 'Technology', date: 'April 20, 2026', read: '8 min read', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 6, title: 'React 19 vs Next.js: What to Choose', category: 'Engineering', date: 'April 15, 2026', read: '10 min read', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
  ];

  const filteredPosts = posts.filter(p => {
    const matchesCategory = activeCategory === 'All' ? !p.featured : (p.category === activeCategory && !p.featured);
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  const featuredPost = posts.find(p => p.featured);

  return (
    <div className="py-5 position-relative overflow-hidden">
      <div className="container pt-5">
        {/* Header & Search */}
        <div className="row align-items-center mb-5 pb-3">
          <motion.div 
            className="col-lg-6 mb-4 mb-lg-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="fw-bold display-4">Insights & <span className="text-gradient">News</span></h1>
            <p className="lead text-muted">Discover the latest strategies, tutorials, and updates from our team.</p>
          </motion.div>
          <motion.div 
            className="col-lg-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="input-group input-group-lg glass-card p-1 rounded-pill">
              <span className="input-group-text bg-transparent border-0 pe-0"><i className="bi bi-search text-muted"></i></span>
              <input 
                type="text" 
                className="form-control bg-transparent border-0 shadow-none ps-3" 
                placeholder="Search articles..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="btn btn-primary rounded-pill px-4">Search</button>
            </div>
          </motion.div>
        </div>

        {/* Featured Article */}
        {featuredPost && activeCategory === 'All' && (
          <motion.div 
            className="glass-card mb-5 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="row g-0">
              <div className="col-lg-6">
                <div className="h-100" style={{ minHeight: '300px', backgroundImage: `url(${featuredPost.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              </div>
              <div className="col-lg-6 p-5 d-flex flex-column justify-content-center">
                <span className="badge bg-primary rounded-pill align-self-start mb-3 px-3 py-2">Featured</span>
                <h2 className="fw-bold mb-3">{featuredPost.title}</h2>
                <p className="text-muted mb-4">An in-depth look into how artificial intelligence is transforming enterprise resource planning and what it means for the future of business operations.</p>
                <div className="d-flex align-items-center justify-content-between mt-auto">
                  <div className="d-flex align-items-center gap-2 text-muted small">
                    <span><i className="bi bi-calendar3 me-1"></i> {featuredPost.date}</span>
                    <span>•</span>
                    <span><i className="bi bi-clock me-1"></i> {featuredPost.read}</span>
                  </div>
                  <Link to="#" className="text-primary fw-bold text-decoration-none">Read More <i className="bi bi-arrow-right"></i></Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Categories */}
        <div className="d-flex gap-2 overflow-auto mb-4 pb-2" style={{ scrollbarWidth: 'none' }}>
          {categories.map((cat, i) => (
            <button 
              key={i} 
              className={`btn rounded-pill px-4 ${activeCategory === cat ? 'btn-primary' : 'glass-card border-0 text-muted'}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="row g-4">
          {filteredPosts.map((post, i) => (
            <motion.div 
              key={post.id} 
              className="col-lg-4 col-md-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="glass-card h-100 d-flex flex-column overflow-hidden group">
                <div style={{ height: '200px', backgroundImage: `url(${post.img})`, backgroundSize: 'cover', backgroundPosition: 'center', transition: 'transform 0.5s ease' }} className="w-100"></div>
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <span className="text-primary small fw-bold mb-2 text-uppercase">{post.category}</span>
                  <h5 className="fw-bold mb-3 line-clamp-2">{post.title}</h5>
                  <div className="d-flex align-items-center justify-content-between mt-auto pt-3 border-top border-secondary">
                    <span className="text-muted small">{post.date}</span>
                    <Link to="#" className="text-decoration-none text-muted hover-primary"><i className="bi bi-arrow-right-circle fs-4"></i></Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-5">
            <h4 className="text-muted">No articles found in this category.</h4>
          </div>
        )}

        {/* Pagination */}
        {filteredPosts.length > 0 && (
          <div className="d-flex justify-content-center mt-5">
            <nav>
              <ul className="pagination gap-2">
                <li className="page-item disabled"><a className="page-link glass-card border-0 rounded-circle text-muted" href="#"><i className="bi bi-chevron-left"></i></a></li>
                <li className="page-item active"><a className="page-link bg-primary border-0 rounded-circle text-white" href="#">1</a></li>
                <li className="page-item"><a className="page-link glass-card border-0 rounded-circle text-muted" href="#">2</a></li>
                <li className="page-item"><a className="page-link glass-card border-0 rounded-circle text-muted" href="#">3</a></li>
                <li className="page-item"><a className="page-link glass-card border-0 rounded-circle text-muted" href="#"><i className="bi bi-chevron-right"></i></a></li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
