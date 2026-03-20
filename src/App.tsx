import React, { useState } from 'react';
import { 
  Terminal, 
  Settings, 
  Cloud, 
  ShieldCheck, 
  Lightbulb, 
  MapPin, 
  History, 
  Award, 
  Quote, 
  Share2, 
  Github, 
  Globe, 
  Phone, 
  Mail,
  Menu,
  X,
  Monitor,
  Users,
  BookOpen,
  Cpu,
  Wifi,
  Battery,
  Tablet,
  Keyboard,
  Eye,
  Printer,
  Laptop,
  Accessibility,
  Network,
  ExternalLink,
  Youtube,
  GraduationCap,
  LifeBuoy
} from 'lucide-react';
import { motion } from 'motion/react';

const IMAGES = {
  logo: "/imagens/logo-1.jpg",
  hero: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070",
  about: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ5f8UmlMtOz0zUgF9Edk8CpQ1AzkNxGMzprXVkIgOPT_yQos0mNQhk878qmuRUNUareW0T4wreKj15uoIpO9pm3ytbgKzBEmBKvVgrZNzbJBoB3hUgbpAXl_I4daVMZ_XIF2cGYp-8imfs6OYbVmiTe6MwT2BTxGh6rwAhRqkVI4j0xsbAL6fcf_twry_-StmTrndfJjO27lJavgmYUJiZhnfneRSlqk4pde-g1dlilcXZMv3FFgSd4vPzRKtfSppb67A6dFmWNxy",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhcMs2QDZ72Mm7SwpXku9ZMGi0VX4WnPwHZZB3n1Zv1Yn0p0fE2yJErv_lbPyBbyB6lPCksHZz1vIcjEDi92VHMQ4tiTeMm66lKZ34lmYbMocyEcEq_dwOF_P1Itimtji4NVzpuECG37KsE_87yFqY0BrzjZSJLPI-O-8ZkMt3PfSGVO95DVnkDh7C18mlf6aolH1R9fk8NTQCd-uNvzhBM-SVECDUOpEtPL1EbaVdyi6a6nhnl5yxyRVERCuiNSz6sEGKwbiSzwSi",
  promethean: "https://ais-pre-juyps7mufrlyhivkqqzbq7-9982198689.europe-west2.run.app/api/attachments/Step%20Id%3A%2039%20-%20image.png",
  promethean2: "https://ais-pre-juyps7mufrlyhivkqqzbq7-9982198689.europe-west2.run.app/api/attachments/Step%20Id%3A%2040%20-%20image.png",
  prometheanEE: "/imagens/APLX_EE_Advanced_UK_primary_0424v1.2-scaled-1-1536x1020.jpg",
  prometheanWB: "/imagens/AP9_EE_Whiteboard_UKI_secondary_2_0424v1-scaled-1-1536x1024.jpg",
  software: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1000",
  accessories: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1000",
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [testStatus, setTestStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          service: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTestEmail = async () => {
    setTestStatus('loading');
    try {
      const response = await fetch('/api/test-email');
      const data = await response.json();
      if (response.ok) {
        setTestStatus('success');
        alert(data.message);
      } else {
        setTestStatus('error');
        alert(data.message);
      }
    } catch (error) {
      console.error('Test error:', error);
      setTestStatus('error');
      alert('Failed to connect to the test endpoint.');
    } finally {
      setTestStatus('idle');
    }
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <img src={IMAGES.logo} alt="Professional Computer Services" className="logo-img" referrerPolicy="no-referrer" />
        </div>

        {/* Desktop Nav */}
        <nav className="nav-desktop">
          {['Home', 'Services', 'Products', 'Promethean', 'About Us', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="nav-link"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mobile-menu"
        >
          {['Home', 'Services', 'Products', 'Promethean', 'About Us', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="nav-link"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}

      <main id="home" className="flex-1">
        {/* Hero Section */}
        <section className="hero-section">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-banner"
            style={{ 
              backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.4) 100%), url("${IMAGES.hero}")` 
            }}
          >
            <div className="hero-content">
              <span className="hero-badge">Based in Ballymahon, Ireland</span>
              <h1 className="hero-title">
                Modern IT Solutions for Irish Businesses & Schools.
              </h1>
              <p className="hero-description">
                Expert managed IT services, cloud solutions, and cybersecurity tailored for businesses and schools across Ireland. We keep your tech running while you grow.
              </p>
              <div className="flex gap-4" style={{ paddingTop: '1rem' }}>
                <a href="#contact" className="btn-primary">
                  Get a Free Consultation
                </a>
                <a href="#contact" className="btn-secondary">
                  Get a personalised Quote
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-container">
          <div>
            <div className="section-header">
              <span className="section-badge">Our Expertise</span>
              <h2 className="section-title">Comprehensive IT Support</h2>
              <div className="title-underline"></div>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid-services"
            >
              {[
                { title: 'Managed IT', desc: 'Proactive 24/7 monitoring and maintenance of your entire IT infrastructure.', icon: Settings },
                { title: 'Cloud Services', desc: 'Seamless transition to secure cloud environments.', icon: Cloud },
                { title: 'Cybersecurity', desc: 'Advanced protection against ransomware, phishing, and data breaches.', icon: ShieldCheck },
                { title: 'IT Consulting', desc: 'Strategic technology roadmaps to align IT with your core business goals.', icon: Lightbulb },
                { title: 'Remote Support', desc: 'Fast and secure remote technical assistance for your team, wherever they are.', icon: Globe },
                { title: 'Hardware Repairs', desc: 'Expert repair services for laptops, desktops, and server hardware.', icon: Settings },
                { title: 'Data Recovery', desc: 'Professional recovery of lost data and certified secure destruction of old drives.', icon: ShieldCheck },
                { title: 'Installation', desc: 'Full setup and configuration of new hardware, networks, and software systems.', icon: Terminal },
                { title: 'Support Contract', desc: 'Tailored maintenance agreements for consistent and reliable IT support.', icon: Award },
                { title: 'Website Design', desc: 'Professional and responsive web design to establish your online presence.', icon: Globe },
                { title: 'Domain & Email Solutions', desc: 'Secure business email and domain management services.', icon: Mail },
                { title: 'Firewall & Security', desc: 'Robust network security and firewall management to protect your data.', icon: ShieldCheck },
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeIn}
                  className="service-card"
                >
                  <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
                    <service.icon size={32} />
                  </div>
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-desc">{service.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="section-container">
          <div>
            <div className="section-header">
              <span className="section-badge">Hardware & Software</span>
              <h2 className="section-title">Our Products</h2>
              <div className="title-underline"></div>
              <p className="service-card-desc" style={{ marginTop: '1rem', maxWidth: '32rem' }}>
                We supply and support a wide range of industry-leading technology products for schools and businesses.
              </p>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid-products"
            >
              {[
                { title: 'Interactive Whiteboards', icon: Monitor, desc: 'Cutting-edge touch displays for classrooms and boardrooms.' },
                { title: 'Microsoft 365', icon: Cloud, desc: 'Full cloud productivity suites and scalable infrastructure.' },
                { title: 'Wireless Networking', icon: Wifi, desc: 'High-speed, reliable Wi-Fi solutions for large environments.' },
                { title: 'Charging Trolleys', icon: Battery, desc: 'Secure storage and charging for tablets and laptops.' },
                { title: 'Tablets', icon: Tablet, desc: 'Versatile mobile devices for education and business use.' },
                { title: 'Accessories', icon: Keyboard, desc: 'Keyboards, mice, cables, and essential peripherals.' },
                { title: 'Monitors', icon: Monitor, desc: 'High-resolution displays for every workspace.' },
                { title: 'Visualisers', icon: Eye, desc: 'Document cameras for crystal-clear presentations.' },
                { title: 'Inks and Toners', icon: Printer, desc: 'Genuine supplies for all major printer brands.' },
                { title: 'ESET Antivirus', icon: ShieldCheck, desc: 'Proactive protection against digital threats.' },
                { title: 'VOIP Phone Systems', icon: Phone, desc: 'Modern communication using 3CX IP PBX.' },
                { title: 'Laptops & Chromebooks', icon: Laptop, desc: 'Reliable computing for students and professionals.' },
                { title: 'Assistive Technology', icon: Accessibility, desc: 'Specialized tools to support diverse learning needs.' },
                { title: 'Networking Equipment', icon: Network, desc: 'Switches, routers, and robust infrastructure hardware.' },
              ].map((product, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeIn}
                  className="product-card"
                >
                  <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}>
                    <product.icon size={32} />
                  </div>
                  <h3 className="service-card-title" style={{ fontSize: '1.125rem' }}>{product.title}</h3>
                  <p className="service-card-desc">{product.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Promethean Services Section */}
        <section id="promethean" className="section-container bg-slate-50">
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
              <div className="section-header" style={{ textAlign: 'left', marginBottom: 0 }}>
                <span className="section-badge">Interactive Solutions</span>
                <h2 className="section-title">Promethean Services</h2>
                <div className="title-underline"></div>
                <div className="service-card-desc" style={{ marginTop: '1.5rem', fontSize: '1.125rem' }}>
                  <p>
                    At Professional Computer Services, we are proud to offer a range of Promethean products designed to enhance learning and collaboration in educational and business environments. Promethean has been at the forefront of interactive technology for over 25 years, providing innovative tools that transform the way we teach, learn, and work.
                  </p>
                </div>
              </div>

              <div className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm">
                <h3 className="text-2xl font-extrabold text-slate-900 mb-6">Why Choose Promethean?</h3>
                <p className="text-slate-600 text-base leading-relaxed mb-8">
                  Promethean’s products are designed with flexibility and scalability in mind, making them suitable for a wide range of applications. Whether you’re looking to enhance classroom learning, improve business meetings, or facilitate remote collaboration, Promethean’s interactive solutions provide the tools you need to succeed.
                </p>
                <div className="h-px w-full bg-slate-100 mb-8"></div>
                <p className="text-primary font-semibold text-lg italic leading-snug">
                  By partnering with Promethean, we bring cutting-edge interactive technology to the Midlands, helping educational institutions and businesses thrive in a digital world.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '3rem', marginBottom: '4rem' }}>
              <h3 className="service-card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                <ExternalLink className="text-primary" size={24} />
                Useful Promethean Resources
              </h3>
              <div className="resource-grid">
                {[
                  { 
                    title: 'Promethean Video Channel', 
                    url: 'https://www.youtube.com/user/PrometheanVideo', 
                    icon: Youtube,
                    desc: 'Watch tutorials, product demos, and classroom inspiration.'
                  },
                  { 
                    title: 'Promethean Learn', 
                    url: 'https://learn.prometheanworld.com/', 
                    icon: GraduationCap,
                    desc: 'Free professional development and training courses.'
                  },
                  { 
                    title: 'Promethean Support', 
                    url: 'https://support.prometheanworld.com/s/article/1795?language=en_US', 
                    icon: LifeBuoy,
                    desc: 'Access technical documentation and support articles.'
                  },
                ].map((link, idx) => (
                  <a 
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resource-link"
                  >
                    <div style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>
                      <link.icon size={32} />
                    </div>
                    <h4 className="service-card-title" style={{ fontSize: '1rem', marginBottom: '0' }}>{link.title}</h4>
                    <p className="service-card-desc" style={{ fontSize: '0.75rem' }}>{link.desc}</p>
                  </a>
                ))}
              </div>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="promethean-grid"
            >
              {[
                { 
                  title: 'Interactive Displays', 
                  desc: 'Promethean’s award-winning ActivPanel series is a cornerstone of modern interactive learning. These displays offer a robust, seamless, and secure user experience, making them ideal for classrooms and meeting rooms. With multi-touch capabilities and high-resolution displays, ActivPanels support dynamic presentations and interactive lessons, fostering engagement and collaboration.', 
                  icon: Monitor,
                  image: IMAGES.prometheanWB
                },
                { 
                  title: 'Teaching Software', 
                  desc: 'Promethean’s software solutions, such as ActivInspire and Explain Everything Advanced, are designed to enhance lesson creation and delivery. ActivInspire integrates teacher-designed resources with robust tools for creating engaging lessons, while Explain Everything Advanced offers a cloud-based platform for vibrant multimedia presentations and real-time collaboration.', 
                  icon: BookOpen,
                  image: IMAGES.software
                },
                { 
                  title: 'Computing Devices and Accessories', 
                  desc: 'To complement their interactive displays, Promethean offers a range of computing devices and accessories. These products are designed to maximise the power of your interactive panels and seamlessly integrate into your existing tech ecosystem. From versatile computing devices to essential accessories, Promethean ensures that your technology setup is both comprehensive and cohesive.', 
                  icon: Cpu,
                  image: IMAGES.accessories
                },
                { 
                  title: 'Professional Development and Support', 
                  desc: 'Promethean is committed to helping educators and business professionals get the most out of their technology. They offer extensive training and professional development resources, ensuring users are well-equipped to utilise their interactive solutions effectively. Additionally, Promethean provides robust support services to address any technical issues and keep your systems running smoothly.', 
                  icon: Users,
                  image: IMAGES.prometheanEE
                },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeIn}
                  className="promethean-card"
                >
                  <div>
                    <h3 className="service-card-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
                    <p className="service-card-desc" style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>{item.desc}</p>
                  </div>
                  {item.image && (
                    <div style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', aspectRatio: '16 / 10', height: '100%' }}>
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="about-us" className="section-container">
          <div className="about-grid">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="about-image-wrapper"
            >
              <img 
                src={IMAGES.about} 
                alt="Team working" 
                className="about-img"
                referrerPolicy="no-referrer"
              />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(37, 99, 235, 0.1)', mixBlendMode: 'multiply' }}></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              <div>
                <span className="section-badge" style={{ marginBottom: '1rem', display: 'block' }}>The Professional Advantage</span>
                <h2 className="section-title">Why Leading Irish Businesses Trust Us</h2>
                <p className="service-card-desc" style={{ fontSize: '1.125rem', marginTop: '1.5rem' }}>
                  We aren't just another IT provider. We are your technology partners, committed to the growth of the Irish digital economy.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                { [
                  { title: 'Local Ballymahon & Surrounding Areas Support', desc: 'On-site support when you need it. No offshore call centers, just real experts in Ballymahon and surrounding areas.', icon: MapPin },
                  { title: '10+ Years Experience', desc: "A decade of navigating the evolving tech landscape for Ireland's SMBs and Enterprises.", icon: History },
                  { title: 'Certified Experts', desc: 'Microsoft, Cisco, and CompTIA certified professionals keeping your systems optimized.', icon: Award },
                ].map((item, idx) => (
                  <div key={idx} className="advantage-item">
                    <div style={{ color: 'var(--primary)', flexShrink: 0 }}>
                      <item.icon size={32} />
                    </div>
                    <div>
                      <h4 className="service-card-title" style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{item.title}</h4>
                      <p className="service-card-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="testimonial-section">
          <div className="testimonial-container">
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              style={{ color: 'var(--primary)' }}
            >
              <Quote size={64} fill="currentColor" />
            </motion.div>
            
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="testimonial-text"
            >
              "Professional Computer Services transformed our infrastructure in just 3 months. Their local Ballymahon team is incredibly responsive and felt like an extension of our own staff. We've seen a 40% reduction in downtime since switching."
            </motion.h3>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
            >
              <div className="avatar-wrapper">
                <img 
                  src={IMAGES.avatar} 
                  alt="Sean O'Connor" 
                  className="avatar-img"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="service-card-title" style={{ color: 'var(--primary)', fontSize: '1.25rem', marginBottom: '0.25rem' }}>Sean O'Connor</div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>CTO, Liffey Logistics Ballymahon</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-container bg-slate-50">
          <div className="contact-grid">
            <div>
              <div className="section-header">
                <span className="section-badge">Get in Touch</span>
                <h2 className="section-title">Contact Us</h2>
                <div className="title-underline"></div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                <div className="contact-info-card">
                  <p style={{ color: 'var(--bg-dark)', fontSize: '1.125rem', marginBottom: '0.5rem' }}>For any inquiries, please call us:</p>
                  <a href="tel:+353906452550" className="contact-phone">
                    +353 90 645 2550
                  </a>
                </div>
                
                <div className="contact-info-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{ color: 'var(--primary)', flexShrink: 0 }}>
                      <MapPin size={32} />
                    </div>
                    <h4 className="service-card-title" style={{ fontSize: '1.25rem', marginBottom: '0' }}>Address</h4>
                  </div>
                  <div className="service-card-desc" style={{ fontSize: '1.125rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <p>Unit 1, Athlone Rd. Industrial Estate</p>
                    <p>Ballymahon</p>
                    <p>Co.Longford</p>
                    <p>N39KH63</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-card">
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Name <span style={{ color: '#ef4444' }}>*</span></label>
                    <input 
                      type="text" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="First" 
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name <span style={{ color: '#ef4444' }}>*</span></label>
                    <input 
                      type="text" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Last" 
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email <span style={{ color: '#ef4444' }}>*</span></label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com" 
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number <span style={{ color: '#ef4444' }}>*</span></label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+353 00 000 0000" 
                    className="form-input"
                    required
                  />
                  <p style={{ fontSize: '0.75rem', color: '#64748b', fontStyle: 'italic' }}>We'll use this to contact you regarding your inquiry.</p>
                </div>

                <div className="form-group">
                  <label className="form-label">Service Interested In <span style={{ color: '#ef4444' }}>*</span></label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select a service</option>
                    <optgroup label="Products">
                      <option value="laptops-chromebooks">Laptops & Chromebooks</option>
                      <option value="tablets">Tablets</option>
                      <option value="monitors-displays">Monitors & Displays</option>
                      <option value="networking-hardware">Networking Hardware</option>
                      <option value="charging-trolleys">Charging Trolleys</option>
                      <option value="visualisers">Visualisers</option>
                      <option value="inks-toners">Inks & Toners</option>
                      <option value="antivirus-software">Antivirus Software (ESET)</option>
                      <option value="voip-systems">VOIP Phone Systems</option>
                      <option value="assistive-tech">Assistive Technology</option>
                    </optgroup>
                    <optgroup label="Services">
                      <option value="managed-it">Managed IT Services</option>
                      <option value="cloud-services">Cloud Services</option>
                      <option value="cybersecurity">Cybersecurity & Firewalls</option>
                      <option value="it-consulting">IT Consulting</option>
                      <option value="remote-support">Remote Support</option>
                      <option value="hardware-repairs">Hardware Repairs</option>
                      <option value="data-recovery">Data Recovery</option>
                      <option value="installation">Installation Services</option>
                      <option value="support-contract">Support Contracts</option>
                      <option value="website-design">Website Design</option>
                      <option value="domain-email">Domain & Email Solutions</option>
                    </optgroup>
                    <optgroup label="Promethean">
                      <option value="promethean-displays">Interactive Displays (ActivPanel)</option>
                      <option value="promethean-software">Teaching Software (ActivInspire)</option>
                      <option value="promethean-devices">Computing Devices & Accessories</option>
                      <option value="promethean-support">Professional Development & Support</option>
                    </optgroup>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Comment or Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4} 
                    placeholder="How can we help you?" 
                    className="form-input"
                    style={{ resize: 'none' }}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Submit'}
                </button>

                {submitStatus === 'success' && (
                  <p style={{ color: '#22c55e', fontWeight: 600, textAlign: 'center' }}>Message sent successfully! We'll be in touch soon.</p>
                )}
                {submitStatus === 'error' && (
                  <p style={{ color: '#ef4444', fontWeight: 600, textAlign: 'center' }}>Failed to send message. Please try again later.</p>
                )}

                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', textAlign: 'center' }}>
                  <button 
                    type="button"
                    onClick={handleTestEmail}
                    disabled={testStatus === 'loading'}
                    style={{ 
                      fontSize: '0.75rem', 
                      color: '#64748b', 
                      background: 'none', 
                      border: 'none', 
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    {testStatus === 'loading' ? 'Testing...' : 'Send Test Email to sales@procomputer.ie'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
