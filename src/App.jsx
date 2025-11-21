import React, { useState, useEffect, useRef } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaDownload,
  FaEye,
  FaPhone,
  FaShieldAlt,
  FaCode,
  FaMobile,
  FaLock,
  FaSearch,
  FaBrain,
  FaUsers,
  FaProjectDiagram,
  FaGraduationCap,
  FaTrophy,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaSun,
  FaMoon,
  FaRocket,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaChevronDown,
  FaChevronUp,
  FaQuoteLeft,
  FaStar,
  FaArrowRight,
  FaBug,
  FaNetworkWired,
  FaFingerprint,
  FaReact,
  FaPython,
  FaNodeJs,
  FaDocker,
  FaLinux,
  FaAws,
  FaVideo,
  FaHospital,
  FaChartLine,
  FaIndustry,
  FaRobot,
  FaGlobe,
  FaUserShield,
  FaBookOpen,
  FaUserSecret,
  FaPlay,
  FaExternalLinkAlt,
  FaClock,
  FaCheckCircle
} from 'react-icons/fa';
import {
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiTensorflow,
  SiReact,
  SiPython,
  SiPhp,
  SiMysql,
  SiBootstrap,
  SiWordpress,
  SiFlutter,
  SiFirebase
} from 'react-icons/si';
import matt from './assets/BenedictImage.png';
import resume from './assets/Mathias_Macheyeki\'s_Resume.pdf';

const MathiasPortfolio = () => {
  const [currentSection, setCurrentSection] = useState('hero');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const [currentTypeIndex, setCurrentTypeIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [skillsInView, setSkillsInView] = useState(false);
  const [projectFilter, setProjectFilter] = useState('all');

  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const educationRef = useRef(null);
  const achievementsRef = useRef(null);
  const portfolioRef = useRef(null);
  const contactRef = useRef(null);

  const typewriterTexts = [
    'Cyber Security Engineer',
    'Digital Forensics Expert',
    'Full-Stack Developer',
    'Security Consultant',
    'Penetration Tester'
  ];

  useEffect(() => {
    // Load theme preference
    const savedTheme = window.localStorage?.getItem('theme') || 'dark';
    setIsDarkMode(savedTheme === 'dark');
  }, []);

  useEffect(() => {
    // Save theme preference
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);
      setShowBackToTop(scrollY > 500);

      // Update current section based on scroll position
      const sections = [
        { id: 'hero', ref: heroRef },
        { id: 'about', ref: aboutRef },
        { id: 'skills', ref: skillsRef },
        { id: 'experience', ref: experienceRef },
        { id: 'education', ref: educationRef },
        { id: 'achievements', ref: achievementsRef },
        { id: 'portfolio', ref: portfolioRef },
        { id: 'contact', ref: contactRef }
      ];

      const current = sections.find(section => {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setCurrentSection(current.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentText = typewriterTexts[currentTypeIndex];
    let timeout;

    if (typewriterText.length < currentText.length) {
      timeout = setTimeout(() => {
        setTypewriterText(currentText.slice(0, typewriterText.length + 1));
      }, 100);
    } else {
      timeout = setTimeout(() => {
        setTypewriterText('');
        setCurrentTypeIndex((prev) => (prev + 1) % typewriterTexts.length);
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [typewriterText, currentTypeIndex, typewriterTexts]);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = resume;
    link.download = 'Mathias_Macheyeki_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
      alert('Message sent successfully!');
    }, 2000);
  };

  const skills = {
    technical: [
      { name: 'Penetration Testing', icon: FaBug, level: 95 },
      { name: 'Network Security', icon: FaNetworkWired, level: 90 },
      { name: 'Digital Forensics', icon: FaFingerprint, level: 88 },
      { name: 'Web Development', icon: FaCode, level: 92 },
      { name: 'Mobile Development', icon: FaMobile, level: 85 },
      { name: 'Secure Coding', icon: FaLock, level: 90 },
      { name: 'Machine Learning', icon: FaBrain, level: 75 },
      { name: 'Cloud Security', icon: FaShieldAlt, level: 80 }
    ],
    tools: [
      { name: 'React', icon: FaReact, color: '#61DAFB' },
      { name: 'Python', icon: FaPython, color: '#3776AB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'Docker', icon: FaDocker, color: '#2496ED' },
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'Linux', icon: FaLinux, color: '#FCC624' },
      { name: 'Security Tools', icon: FaShieldAlt, color: '#FF6B6B' }
    ]
  };

  const experiences = [
    {
  title: 'Nexor Hotspot Management Platform',
  company: 'Personal Project – 2025',
  period: '2025',
  description:
    'A comprehensive hotspot management platform integrating WiFi control, automated captive portals, mobile money payments, and device provisioning. Designed for ISPs, offices, and public WiFi providers using TP-Link Omada infrastructure.',
  achievements: [
    'Integrated with TP-Link Omada Controller for centralized WiFi and device management',
    'Developed admin and customer roles with secure JWT authentication',
    'Implemented AzamPay mobile money payment processing for hotspot subscriptions',
    'Automated captive portal setup and configuration for seamless WiFi access',
    'Built a revenue tracking system for payments and subscription lifecycle',
    'Provisioned and monitored Omada devices through the OpenAPI v1 controller',
    'Developed full frontend with React 18 + Vite + Tailwind and backend using NestJS + Prisma'
  ]
}
,
  {
    title: 'IT Consultant & Microsoft Dynamics 365 Business Central Developer',
    company: 'Athena Core Technologies – Dar es Salaam',
    period: 'Nov 2024 – Present',
    description:
      'Leading ERP customization, AL development, SQL integrations, and infrastructure optimization. Providing Business Central support, system administration, and secure cloud/on-premise solutions.',
    achievements: [
      'Developed and customized multiple Business Central extensions (AL)',
      'Integrated BC with SQL databases and external applications',
      'Implemented secure system configurations across Windows Server & Azure',
      'Delivered end-user training and resolved complex ERP issues',
      'Enhanced data flow and reporting accuracy across departments'
    ]
  },

  {
    title: 'LAN Infrastructure Installation Project',
    company: 'GO-JO Company (Client: Kondoa Town Council), Arusha',
    period: 'Sep 2023 – Nov 2023',
    description:
      'Designed and implemented a complete LAN infrastructure for a government office building, ensuring secure and scalable network communication.',
    achievements: [
      'Installed structured UTP cabling and configured switches/routers',
      'Optimized routing, switching, DHCP, and network segmentation',
      'Conducted performance testing and troubleshooting',
      'Trained ICT staff on maintaining and monitoring the network'
    ]
  },

  {
    title: 'Practical Training – IT Support & System Administration',
    company: 'Kondoa Town Council, Tanzania',
    period: 'Jun 2022 – Sep 2022',
    description:
      'Provided daily technical support, server administration, network troubleshooting, and system maintenance for the council’s ICT infrastructure.',
    achievements: [
      'Administered Linux & Windows servers ensuring uptime and reliability',
      'Configured firewalls, routers, and switches for secure operations',
      'Resolved hardware/software issues across multiple departments',
      'Performed daily backups and system integrity checks'
    ]
  },

  // ⭐ Leave TEYORA as you said — it stays the same ⭐
  {
    title: 'Co-Founder & CTO',
    company: 'TEYORA',
    period: '2021 – Present',
    description:
      'Founded a tech startup offering cybersecurity, digital forensics, and full-stack development services.',
    achievements: [
      'Built team of 5+ skilled professionals',
      'Secured contracts worth $10K+',
      'Developed proprietary security tools',
      'Established partnerships with 10+ companies'
    ]
  }
];


  const education = [
    {
      degree: 'B.Sc. Cyber Security & Digital Forensics Engineering',
      institution: 'University of Dodoma',
      period: '2020–2024',
      honors: 'Magna Cum Laude',
      icon: FaGraduationCap
    },
    {
      degree: 'Advanced Secondary School Education',
      institution: 'Bagamoyo Secondary School',
      period: '2018–2020',
      icon: FaGraduationCap
    },
    {
      degree: 'Secondary School Education',
      institution: 'Scolastica Secondary School',
      period: '2013–2017',
      icon: FaGraduationCap
    }
  ];

  const achievements = [
    {
      title: 'Top 1000 World List',
      event: 'PwnTillDown Online Battlefield',
      year: '2025',
      description: 'Competing among thousands of global participants in this prestigious cybersecurity competition',
      icon: FaTrophy,
      color: 'text-yellow-500'
    },
    {
      title: 'Developing Secure Software  (LFD121)',
      event: 'The Linux Foundation',
      year: '2023',
      description: 'Professional certification in developing secure web applications',
      icon: FaShieldAlt,
      color: 'text-green-500'
    },
    {
      title: 'Cybersecurity Essentials',
      event: 'Cisco Networking Academy',
      year: '2022',
      description: ' For completing the Cisco Networking Academy® Cybersecurity Essentials course, and demonstrating the various cybersecurity abilities',
      icon: FaRocket,
      color: 'text-blue-500'
    }
  ];

  const testimonials = [
    {
      name: 'Client',
      quote: 'Benedict demonstrates exceptional technical skills and professionalism in cybersecurity and development projects.',
      rating: 5
    },
    {
      name: 'Client 2',
      quote: 'Outstanding problem-solving abilities and deep understanding of secure systems architecture.',
      rating: 5
    },
    {
      name: 'Client 3',
      quote: 'Reliable, innovative, and delivers exceptional results consistently.',
      rating: 5
    }
  ];

  const portfolioItems = [
    {
      title: 'Video Forensic Tool',
      description: 'Forensic video analysis tool designed to support evidence admissibility in court proceedings. Developed as part of a collaborative team.',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop',
      tags: ['Python', 'OpenCV', 'Digital Forensics', 'Machine Learning'],
      category: 'forensics',
      status: 'completed',
      teamProject: true,
      icon: FaVideo,
      color: 'from-red-500 to-pink-600'
    },
    {
      title: 'Clinic & Optical Shop Management System',
      description: 'Custom management solution for Opti-Clarity, streamlining clinic and optical shop operations with inventory and patient management.',
      image: 'https://images.unsplash.com/photo-1559090336-65e03f0fb62f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2xhc3NlcyUyMGltYWdlfGVufDB8fDB8fHww?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'MongoDB', 'Management System'],
      category: 'web',
      status: 'completed',
      teamProject: false,
      icon: FaHospital,
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Student Records Management System',
      description: 'Complete records management platform for the Earth Science Institute of Shinyanga with secure data handling and reporting.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tags: ['PHP', 'MySQL', 'Bootstrap', 'Security'],
      category: 'web',
      status: 'completed',
      teamProject: false,
      icon: FaGraduationCap,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'AgropriceAI',
      description: 'AI-driven platform for crop price prediction across five major regions, enabling better decision-making for farmers and traders.',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&h=600&fit=crop',
      tags: ['Python', 'TensorFlow', 'React', 'AI/ML', 'Agriculture'],
      category: 'ai',
      status: 'completed',
      teamProject: false,
      icon: FaChartLine,
      color: 'from-orange-500 to-red-600',
      featured: true
    },
    {
      title: 'Mines Inspection System',
      description: 'Digital inspection system for the Mining Commission. Collaborative development for streamlined mining operations monitoring.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Mobile App'],
      category: 'web',
      status: 'ongoing',
      teamProject: true,
      icon: FaIndustry,
      color: 'from-gray-600 to-gray-800'
    },
    {
      title: 'AI Customer Support Chatbot',
      description: 'AI-powered chatbot providing automated customer support and integrating with multiple e-commerce platforms.',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop',
      tags: ['Python', 'NLP', 'Machine Learning', 'API Integration'],
      category: 'ai',
      status: 'completed',
      teamProject: false,
      icon: FaRobot,
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Hetamis Company Website V2 & Blog',
      description: 'Second version of the company\'s official website and integrated blog, focusing on modern UI and enhanced user experience.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      tags: ['React', 'Next.js', 'WordPress', 'UI/UX'],
      category: 'web',
      status: 'ongoing',
      teamProject: false,
      icon: FaGlobe,
      color: 'from-blue-600 to-purple-600'
    },
    {
      title: 'External Authentication Portal',
      description: 'Secure authentication portal for Hightech Innovations Company Limited. Team-developed solution with advanced security features.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
      tags: ['Node.js', 'JWT', 'OAuth', 'Security', 'React'],
      category: 'security',
      status: 'completed',
      teamProject: true,
      icon: FaUserShield,
      color: 'from-indigo-500 to-blue-600'
    },
    {
      title: 'Use Uni Services E-Learning Platform',
      description: 'Platform for selling online courses at useuniservices.com, supporting multiple course categories and payment methods.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'Payment Gateway', 'LMS'],
      category: 'web',
      status: 'completed',
      teamProject: false,
      icon: FaBookOpen,
      color: 'from-green-600 to-blue-600',
      liveUrl: 'https://useuniservices.com'
    },
    {
      title: 'Confidential Internal Projects',
      description: 'Various proprietary systems for businesses and organizations. Details confidential due to privacy agreements and NDAs.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
      tags: ['Confidential', 'Enterprise', 'Custom Solutions'],
      category: 'enterprise',
      status: 'completed',
      teamProject: true,
      icon: FaUserSecret,
      color: 'from-gray-700 to-black',
      confidential: true
    }
  ];

  const projectCategories = [
    { id: 'all', label: 'All Projects', count: portfolioItems.length },
    { id: 'web', label: 'Web Development', count: portfolioItems.filter(p => p.category === 'web').length },
    { id: 'ai', label: 'AI/ML', count: portfolioItems.filter(p => p.category === 'ai').length },
    { id: 'security', label: 'Security', count: portfolioItems.filter(p => p.category === 'security').length },
    { id: 'forensics', label: 'Forensics', count: portfolioItems.filter(p => p.category === 'forensics').length },
    { id: 'enterprise', label: 'Enterprise', count: portfolioItems.filter(p => p.category === 'enterprise').length }
  ];

  const filteredProjects = projectFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(project => project.category === projectFilter);

  const navigationItems = [
    { id: 'hero', label: 'Home', ref: heroRef },
    { id: 'about', label: 'About', ref: aboutRef },
    { id: 'skills', label: 'Skills', ref: skillsRef },
    { id: 'experience', label: 'Experience', ref: experienceRef },
    { id: 'education', label: 'Education', ref: educationRef },
    { id: 'achievements', label: 'Achievements', ref: achievementsRef },
    { id: 'portfolio', label: 'Portfolio', ref: portfolioRef },
    { id: 'contact', label: 'Contact', ref: contactRef }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? `${isDarkMode ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-md shadow-lg border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}` 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className={`text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent`}>
                B.N
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map(({ id, label, ref }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(ref)}
                  className={`relative py-2 px-1 text-sm font-medium transition-colors duration-200 ${
                    currentSection === id
                      ? `${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`
                      : `${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`
                  }`}
                >
                  {label}
                  {currentSection === id && (
                    <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full`}></div>
                  )}
                </button>
              ))}
            </div>

            {/* Theme Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full transition-colors duration-200 ${
                  isDarkMode ? 'text-yellow-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {isDarkMode ? <FaSun /> : <FaMoon />}
              </button>
              
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`md:hidden p-2 rounded-md ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <div className={`h-0.5 w-6 bg-current transform transition-transform duration-200 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
                  <div className={`h-0.5 w-6 bg-current transition-opacity duration-200 ${isMenuOpen ? 'opacity-0' : ''}`}></div>
                  <div className={`h-0.5 w-6 bg-current transform transition-transform duration-200 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className={`md:hidden py-4 border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              {navigationItems.map(({ id, label, ref }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(ref)}
                  className={`block w-full text-left py-2 px-4 text-sm font-medium transition-colors duration-200 ${
                    currentSection === id
                      ? `${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`
                      : `${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className={`min-h-screen flex items-center justify-center relative overflow-hidden ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-spin slow"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left">
              <div className={`inline-block px-4 py-2 rounded-full ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-600'} text-sm font-medium mb-6`}>
                 Welcome to my portfolio
              </div>
              
              <h1 className={`text-5xl md:text-7xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6 leading-tight`}>
                <span className="block">Benedict</span>
                <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Nsale
                </span>
              </h1>

              <div className={`text-xl md:text-2xl ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-4 h-8`}>
                <span className="text-blue-500 font-semibold">
                  {typewriterText}
                  <span className="animate-pulse">|</span>
                </span>
              </div>

              <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-8 max-w-2xl`}>
                Building secure, intelligent digital systems with clean, modern code. Specializing in cybersecurity, digital forensics, and full-stack development.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button 
                  onClick={downloadCV}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <FaDownload />
                  <span>Download CV</span>
                </button>
                <button 
                  onClick={() => scrollToSection(portfolioRef)}
                  className={`border-2 ${isDarkMode ? 'border-gray-600 text-gray-300 hover:border-gray-500' : 'border-gray-300 text-gray-700 hover:border-gray-400'} px-8 py-4 rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2`}
                >
                  <FaEye />
                  <span>View Projects</span>
                </button>
              </div>

              {/* Social Links */}
              <div className="flex justify-center lg:justify-start space-x-6">
                {[
                      { icon: FaGithub, href: 'https://github.com/BenStance', target: '_blank', label: 'GitHub' },
                      { icon: FaLinkedin, href: 'https://www.linkedin.com/in/benedict-nsale-75a227257', target: '_blank', label: 'LinkedIn' },
                      { icon: FaEnvelope, href: 'mailto:23ycnsale@gmail.com', label: 'Email' },
                      { icon: FaWhatsapp, href: 'https://wa.me/255622472600', label: 'WhatsApp' }
                    ].map(({ icon: Icon, href, target, label }) => (
                    <a
                      key={label}
                      href={href}
                      target={target || '_blank'}
                      rel="noopener noreferrer"
                      className={`p-3 rounded-full ${isDarkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white' : 'bg-white text-gray-700 hover:bg-gray-100 hover:text-gray-900'} shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200`}
                      aria-label={label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
              </div>
            </div>

            {/* Profile Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-gradient-to-r from-blue-500 to-purple-600 p-1 shadow-2xl">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img
                      src={matt}
                      alt="Benedict Nsale"
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className={`absolute -top-4 -right-4 p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-full shadow-lg animate-bounce`}>
                  <FaShieldAlt className="w-6 h-6 text-blue-500" />
                </div>
                <div className={`absolute -bottom-4 -left-4 p-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-full shadow-lg animate-bounce delay-500`}>
                  <FaCode className="w-6 h-6 text-purple-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection(aboutRef)}
            className={`p-2 rounded-full ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}
          >
            <FaChevronDown className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className={`py-20 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              About <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl p-8 shadow-xl`}>
              <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
                Professional Summary
              </h3>
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed mb-6`}>
  Results-oriented IT Specialist and Cybersecurity Engineer with hands-on experience in 
  system administration, cloud platforms, ERP customization, and secure software development. 
  Skilled in Windows/Linux server management, Azure cloud integration, penetration testing, 
  digital forensics, and full-stack web development.
</p>

<p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed mb-8`}>
  Currently working as an IT Consultant – Microsoft Dynamics 365 Business Central at 
  Athena Core Technologies, specializing in AL development, SQL integration, and secure 
  infrastructure operations. Passionate about cybersecurity, automation, and creating 
  scalable digital solutions that improve organizational efficiency and resilience.
</p>

              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: '20+', label: 'Projects Completed' },
                  { number: '4+', label: 'Years Experience' },
                  { number: '20+', label: 'Happy Clients' },
                  { number: '10+', label: 'Security Audits' }
                ].map(({ number, label }) => (
                  <div key={label} className="text-center">
                    <div className={`text-3xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'} mb-2`}>
                      {number}
                    </div>
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
                Areas of Expertise
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                    Technical Skills
                  </h4>
                  <div className="space-y-3">
                    {[
                      'Penetration Testing',
                      'Network Security',
                      'Digital Forensics & Incident Response',
                      'Web & Mobile App Development',
                      'Secure Coding Practices (OWASP)',
                      'Vulnerability Assessment'
                    ].map((skill) => (
                      <div key={skill} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                    Professional Skills
                  </h4>
                  <div className="space-y-3">
                    {[
                      'Problem Solving & Analytical Thinking',
                      'Communication & Team Collaboration',
                      'Project Management',
                      'Freelance Project Handling',
                      'UI/UX Awareness in Security Design',
                      'Basic Machine Learning Concepts'
                    ].map((skill) => (
                      <div key={skill} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className={`py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Technical <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          {/* Technical Skills with Progress Bars */}
          <div className="mb-16">
            <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-8 text-center`}>
              Core Competencies
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {skills.technical.map(({ name, icon: Icon, level }) => (
                <div key={name} className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Icon className="w-6 h-6 text-blue-500" />
                      <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {name}
                      </span>
                    </div>
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {level}%
                    </span>
                  </div>
                  <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: skillsInView ? `${level}%` : '0%' }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div>
            <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-8 text-center`}>
              Tools & Technologies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {skills.tools.map(({ name, icon: Icon, color }) => (
                <div key={name} className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group`}>
                  <Icon 
                    className="w-12 h-12 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" 
                    style={{ color }}
                  />
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section ref={experienceRef} className={`py-20 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Professional <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className={`absolute left-8 top-0 bottom-0 w-0.5 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-300'}`}></div>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative flex items-start space-x-8">
                  {/* Timeline Dot */}
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <FaLaptopCode className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-1`}>
                          {exp.title}
                        </h3>
                        <p className="text-blue-500 font-semibold mb-1">{exp.company}</p>
                        <div className={`flex items-center space-x-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          <FaCalendarAlt className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed`}>
                      {exp.description}
                    </p>
                    
                    {exp.achievements && (
                      <div>
                        <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-3`}>
                          Key Achievements:
                        </h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {exp.achievements.map((achievement, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <FaArrowRight className="w-3 h-3 text-blue-500 mt-1 flex-shrink-0" />
                              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                {achievement}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section ref={educationRef} className={`py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Educational <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Background</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {education.map((edu, index) => (
              <div key={index} className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-8 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <edu.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                    {edu.degree}
                  </h3>
                  <p className="text-blue-500 font-semibold mb-2">{edu.institution}</p>
                  <div className={`flex items-center justify-center space-x-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                    <FaCalendarAlt className="w-4 h-4" />
                    <span>{edu.period}</span>
                  </div>
                  {edu.honors && (
                    <div className={`text-sm font-semibold text-yellow-500`}>
                      {edu.honors}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section ref={achievementsRef} className={`py-20 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Achievements & <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Certifications</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className={`${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-xl p-8 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300`}>
                <div className={`w-20 h-20 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <achievement.icon className={`w-10 h-10 ${achievement.color}`} />
                </div>
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                  {achievement.title}
                </h3>
                <p className="text-blue-500 font-semibold mb-2">{achievement.event}</p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  {achievement.year}
                </p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Portfolio Section */}
      <section ref={portfolioRef} className={`py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Featured <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-8"></div>
            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} max-w-3xl mx-auto`}>
              A showcase of innovative solutions spanning cybersecurity, AI, web development, and digital forensics
            </p>
          </div>

          {/* Project Categories Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {projectCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setProjectFilter(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  projectFilter === category.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : `${isDarkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-700 hover:bg-gray-100'} shadow-md`
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl overflow-hidden shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group ${project.featured ? 'lg:col-span-2' : ''}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex space-x-2 mb-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-1 bg-green-500 text-white px-3 py-1 rounded-full text-sm hover:bg-green-600 transition-colors"
                          >
                            <FaExternalLinkAlt className="w-3 h-3" />
                            <span>Live</span>
                          </a>
                        )}
                        {!project.confidential && (
                          <button className="flex items-center space-x-1 bg-blue-500 text-white px-3 py-1 rounded-full text-sm hover:bg-blue-600 transition-colors">
                            <FaGithub className="w-3 h-3" />
                            <span>Code</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    {project.featured && (
                      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        ⭐ Featured
                      </div>
                    )}
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'completed' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-orange-500 text-white'
                    }`}>
                      {project.status === 'completed' ? '✓ Completed' : '🔄 Ongoing'}
                    </div>
                    {project.teamProject && (
                      <div className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        👥 Team Project
                      </div>
                    )}
                    {project.confidential && (
                      <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        🔒 Confidential
                      </div>
                    )}
                  </div>

                  {/* Project Icon */}
                  <div className="absolute top-4 right-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${project.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <project.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-3`}>
                    {project.title}
                  </h3>
                  <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-4 leading-relaxed text-sm`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className={`px-3 py-1 ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'} rounded-full text-xs font-medium`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-4">
                      {!project.confidential && (
                        <button className="flex items-center space-x-2 text-blue-500 hover:text-blue-600 transition-colors duration-200 text-sm">
                          <FaGithub />
                          <span>Code</span>
                        </button>
                      )}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-green-500 hover:text-green-600 transition-colors duration-200 text-sm"
                        >
                          <FaExternalLinkAlt />
                          <span>Live Site</span>
                        </a>
                      ) : (
                        <button className="flex items-center space-x-2 text-purple-500 hover:text-purple-600 transition-colors duration-200 text-sm">
                          <FaEye />
                          <span>Demo</span>
                        </button>
                      )}
                    </div>
                    
                    {project.teamProject && (
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <FaUsers className="w-3 h-3" />
                        <span>Team</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className={`text-3xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'} mb-2`}>
                {portfolioItems.length}+
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Total Projects
              </div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'} mb-2`}>
                {portfolioItems.filter(p => p.status === 'completed').length}
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Completed
              </div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${isDarkMode ? 'text-orange-400' : 'text-orange-600'} mb-2`}>
                {portfolioItems.filter(p => p.status === 'ongoing').length}
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Ongoing
              </div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${isDarkMode ? 'text-purple-400' : 'text-purple-600'} mb-2`}>
                {portfolioItems.filter(p => p.teamProject).length}
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Team Projects
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={`py-20 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              What People <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Say</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className={`${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl p-8 shadow-xl`}>
              <div className="text-center">
                <FaQuoteLeft className="w-12 h-12 text-blue-500 mx-auto mb-6" />
                <p className={`text-xl ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed mb-8 italic`}>
                  "{testimonials[currentTestimonial].quote}"
                </p>
                
                <div className="flex justify-center space-x-1 mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <FaStar key={i} className="w-5 h-5 text-yellow-500" />
                  ))}
                </div>
                
                <div>
                  <h4 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-1`}>
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-blue-500 mb-2">{testimonials[currentTestimonial].title}</p>
                  {testimonials[currentTestimonial].email && (
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {testimonials[currentTestimonial].email}
                    </p>
                  )}
                  {testimonials[currentTestimonial].phone && (
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {testimonials[currentTestimonial].phone}
                    </p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Testimonial Indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial ? 'bg-blue-500' : isDarkMode ? 'bg-gray-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className={`py-20 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Get In <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-8 shadow-lg`}>
                <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                      <FaEnvelope className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Primary Email
                      </p>
                      <a 
                        href="mailto:23ycnsale@gmail.com"
                        className="text-blue-500 hover:text-blue-600 transition-colors duration-200"
                      >
                        23ycnsale@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                      <FaEnvelope className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Business Email
                      </p>
                      <a 
                        href="mailto:benedict@teyora.co.tz"
                        className="text-purple-500 hover:text-purple-600 transition-colors duration-200"
                      >
                        benedict@teyora.co.tz
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <FaPhone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Phone
                      </p>
                      <a 
                        href="tel:+255622472600"
                        className="text-green-500 hover:text-green-600 transition-colors duration-200"
                      >
                        +255 622 472 600
                      </a>
                    </div>
                  </div>
                </div>
                
                {/* Social Links */}
                <div className="mt-8">
                  <h4 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                    Connect With Me
                  </h4>
                  <div className="flex space-x-4">
                    {[
                      { icon: FaGithub, href: 'https://github.com/BenStance', label: 'GitHub', color: 'bg-gray-700' },
                      { icon: FaLinkedin, href: 'https://www.linkedin.com/in/benedict-nsale-75a227257', label: 'LinkedIn', color: 'bg-blue-600' },
                      { icon: FaWhatsapp, href: 'https://wa.me/255622472600', label: 'WhatsApp', color: 'bg-green-500' }
                    ].map(({ icon: Icon, href, label, color }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 ${color} rounded-full flex items-center justify-center text-white hover:scale-110 transform transition-all duration-200 shadow-lg hover:shadow-xl`}
                        aria-label={label}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-8 shadow-lg`}>
              <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
                Send Message
              </h3>
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className={`w-full px-4 py-3 rounded-lg border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'} focus:ring-2 focus:ring-blue-200 outline-none transition-colors duration-200`}
                    placeholder="Enter your name"
                    required
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className={`w-full px-4 py-3 rounded-lg border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'} focus:ring-2 focus:ring-blue-200 outline-none transition-colors duration-200`}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Message
                  </label>
                  <textarea rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className={`w-full px-4 py-3 rounded-lg border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'} focus:ring-2 focus:ring-blue-200 outline-none transition-colors duration-200 resize-none`}
                    placeholder="Write your message here..."
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <FaEnvelope />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 ${isDarkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-white border-t border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-4 mb-6">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                B.N
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Benedict Nsale
              </div>
            </div>
            
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
              Building secure, intelligent digital systems with clean, modern code.
            </p>
            
            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {navigationItems.slice(1).map(({ id, label, ref }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(ref)}
                  className={`text-sm ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}
                >
                  {label}
                </button>
              ))}
            </div>
            
            {/* Social Links */}
            <div className="flex justify-center space-x-6 mb-8">
              {[
                  { icon: FaGithub, href: 'https://github.com/BenStance', label: 'GitHub' },
                  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/benedict-nsale-75a227257', label: 'LinkedIn' },
                  { icon: FaEnvelope, href: 'mailto:23ycnsale@gmail.com', label: 'Email' },
                  { icon: FaWhatsapp, href: 'https://wa.me/255622472600', label: 'WhatsApp' }
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-full ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'} transition-all duration-200 hover:scale-110`}
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
            </div>
            
            {/* Copyright */}
            <div className={`pt-8 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                © {new Date().getFullYear()} Benedict Nsale. All rights reserved.
              </p>
              <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'} mt-2`}>
                Built with React + Vite | Designed with ❤️
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center group`}
          aria-label="Scroll to top"
        >
          <FaChevronUp className="w-6 h-6 group-hover:animate-bounce" />
        </button>
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 left-8 flex flex-col space-y-4 z-50">
        {/* WhatsApp */}
        <a
          href="https://wa.me/255622472600"
          className="w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group"
          aria-label="WhatsApp"
        >
          <FaWhatsapp className="w-6 h-6 group-hover:animate-pulse" />
        </a>
        
        {/* Email */}
        <a
          href="mailto:23ycnsale@gmail.com"
          className="w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group"
          aria-label="Email"
        >
          <FaEnvelope className="w-6 h-6 group-hover:animate-pulse" />
        </a>
      </div>

      {/* Skills Animation Trigger */}
      <div
        ref={(el) => {
          if (el && !skillsInView) {
            const observer = new IntersectionObserver(
              ([entry]) => {
                if (entry.isIntersecting) {
                  setSkillsInView(true);
                  observer.disconnect();
                }
              },
              { threshold: 0.5 }
            );
            observer.observe(el);
          }
        }}
        className="absolute top-1/2 opacity-0 pointer-events-none"
        style={{ transform: 'translateY(-50%)' }}
      />
    </div>
  );
};

export default MathiasPortfolio;