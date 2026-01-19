import { useState, useEffect, useRef } from 'react';
import {
  TreePine, Leaf, Sprout, Trees, Mountain, Sun, Wind, Droplets,
  ArrowRight, Menu, X, ChevronDown, ChevronUp, Mail, Phone, MapPin,
  Linkedin, Twitter, Github, Clock, DollarSign, Users, TrendingUp,
  FileText, Workflow, Bot, Database, Settings, Briefcase, Heart,
  Scale, Building2, ShoppingCart, Home, Cog, CheckCircle2, Circle,
  Sparkles, Send
} from 'lucide-react';

// Intersection Observer Hook
function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (options.once !== false) {
          observer.unobserve(entry.target);
        }
      } else if (options.once === false) {
        setIsInView(false);
      }
    }, { threshold: options.threshold || 0.1, ...options });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [options.threshold, options.once]);

  return [ref, isInView];
}

// Animated Counter Hook
function useCounter(end, duration = 2000, isVisible = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration, isVisible]);

  return count;
}

// Falling Leaves Component
function FallingLeaves() {
  const leaves = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 12 + Math.random() * 8,
    size: 12 + Math.random() * 12,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute animate-fall opacity-40"
          style={{
            left: `${leaf.left}%`,
            animationDelay: `${leaf.delay}s`,
            animationDuration: `${leaf.duration}s`,
          }}
        >
          <Leaf
            size={leaf.size}
            className="text-sage-500"
            style={{ transform: `rotate(${Math.random() * 360}deg)` }}
          />
        </div>
      ))}
    </div>
  );
}

// Forest Silhouette SVG
function ForestSilhouette({ className = "", layer = 1 }) {
  const opacity = layer === 1 ? 0.15 : layer === 2 ? 0.1 : 0.05;
  const color = layer === 1 ? "#1B4332" : layer === 2 ? "#2D6A4F" : "#40916C";

  return (
    <svg
      className={`absolute bottom-0 w-full ${className}`}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      style={{ opacity }}
    >
      <path
        fill={color}
        d="M0,320 L0,200
           L40,200 L60,120 L80,200
           L120,200 L150,80 L180,200
           L220,200 L240,140 L260,200
           L320,200 L360,60 L400,200
           L440,200 L470,100 L500,200
           L560,200 L600,40 L640,200
           L700,200 L730,120 L760,200
           L820,200 L860,70 L900,200
           L960,200 L1000,90 L1040,200
           L1100,200 L1140,50 L1180,200
           L1240,200 L1280,110 L1320,200
           L1380,200 L1410,80 L1440,200
           L1440,320 Z"
      />
    </svg>
  );
}

// Growing Tree SVG Animation
function GrowingTree({ isVisible }) {
  return (
    <svg viewBox="0 0 200 300" className="w-full h-full max-w-md mx-auto">
      {/* Roots */}
      <g className={`transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <path d="M100 280 Q80 290 60 295" stroke="#5C4033" strokeWidth="3" fill="none" />
        <path d="M100 280 Q120 290 140 295" stroke="#5C4033" strokeWidth="3" fill="none" />
        <path d="M100 275 Q70 285 50 280" stroke="#5C4033" strokeWidth="2" fill="none" />
        <path d="M100 275 Q130 285 150 280" stroke="#5C4033" strokeWidth="2" fill="none" />
      </g>

      {/* Trunk */}
      <rect
        x="90" y="180" width="20" height="100"
        fill="#5C4033"
        className={`transition-all duration-1000 delay-300 origin-bottom ${isVisible ? 'scale-y-100' : 'scale-y-0'}`}
      />

      {/* Branches */}
      <g className={`transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <path d="M100 180 Q60 160 40 120" stroke="#5C4033" strokeWidth="4" fill="none" />
        <path d="M100 180 Q140 160 160 120" stroke="#5C4033" strokeWidth="4" fill="none" />
        <path d="M100 150 Q70 130 50 90" stroke="#5C4033" strokeWidth="3" fill="none" />
        <path d="M100 150 Q130 130 150 90" stroke="#5C4033" strokeWidth="3" fill="none" />
      </g>

      {/* Canopy/Leaves */}
      <g className={`transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} style={{ transformOrigin: '100px 100px' }}>
        <ellipse cx="100" cy="80" rx="70" ry="60" fill="#2D6A4F" />
        <ellipse cx="60" cy="100" rx="40" ry="35" fill="#40916C" />
        <ellipse cx="140" cy="100" rx="40" ry="35" fill="#40916C" />
        <ellipse cx="100" cy="50" rx="50" ry="40" fill="#52B788" />
        <ellipse cx="70" cy="70" rx="30" ry="25" fill="#74A57F" />
        <ellipse cx="130" cy="70" rx="30" ry="25" fill="#74A57F" />
      </g>
    </svg>
  );
}

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#approach', label: 'Approach' },
    { href: '#services', label: 'Services' },
    { href: '#calculator', label: 'ROI Calculator' },
    { href: '#results', label: 'Results' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'backdrop-forest shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative">
              <TreePine className="w-8 h-8 text-forest-700 group-hover:text-forest-600 transition-colors" />
              <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-sage-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-semibold text-forest-900">Pinecrest AI</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-forest-800 hover:text-forest-600 transition-colors text-sm font-medium relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-forest-600 transition-all group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="wood-button bg-bark-600 text-cream-100 px-5 py-2 rounded-full text-sm font-medium hover:bg-bark-500"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-forest-800"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-cream-100/95 backdrop-blur-lg rounded-2xl p-4 mb-4 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 px-4 text-forest-800 hover:bg-moss-200 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block mt-2 text-center bg-bark-600 text-cream-100 py-3 rounded-full font-medium"
            >
              Get Started
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const [heroRef, heroInView] = useInView();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream-50 to-moss-200">
      {/* Parallax Forest Layers */}
      <div className="absolute inset-0">
        <ForestSilhouette layer={3} className="translate-y-10" />
        <ForestSilhouette layer={2} className="translate-y-5" />
        <ForestSilhouette layer={1} />
      </div>

      {/* Organic Background Shapes */}
      <div className="absolute inset-0 organic-bg" />

      {/* Content */}
      <div ref={heroRef} className="relative z-20 max-w-6xl mx-auto px-4 pt-20 pb-32 text-center">
        <div className={`transition-all duration-1000 ${heroInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-cream-100/80 backdrop-blur-sm px-4 py-2 rounded-full mb-8 leaf-shadow">
            <Leaf className="w-4 h-4 text-forest-600" />
            <span className="text-sm text-forest-700 font-medium">AI-Powered Automation</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-forest-900 mb-6 leading-tight">
            Rooted in Automation.
            <br />
            <span className="text-forest-600">Branching into the Future.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-forest-700 max-w-2xl mx-auto mb-10 leading-relaxed">
            Let your business grow naturally with intelligent automation systems that work like nature—effortlessly, reliably, and always evolving.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="wood-button bg-bark-600 text-cream-100 px-8 py-4 rounded-full text-lg font-medium flex items-center gap-2 hover:bg-bark-500"
            >
              <Sprout className="w-5 h-5" />
              Plant the Seed
            </a>
            <a
              href="#approach"
              className="group bg-cream-100/80 backdrop-blur-sm text-forest-700 px-8 py-4 rounded-full text-lg font-medium flex items-center gap-2 hover:bg-cream-100 transition-colors leaf-shadow"
            >
              <Trees className="w-5 h-5" />
              Explore the Forest
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Animated Tree */}
        <div className={`mt-12 h-64 transition-all duration-1000 delay-500 ${heroInView ? 'opacity-100' : 'opacity-0'}`}>
          <GrowingTree isVisible={heroInView} />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-forest-600" />
      </div>
    </section>
  );
}

// Problem Section
function ProblemSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });

  const painPoints = [
    { icon: Clock, text: "Drowning in repetitive tasks" },
    { icon: Database, text: "Data scattered like fallen leaves" },
    { icon: TrendingUp, text: "Growth stunted by busywork" },
  ];

  return (
    <section ref={sectionRef} className="relative py-24 bg-forest-900 overflow-hidden">
      {/* Tangled Vines Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 800 600">
          <path d="M0,100 Q200,50 400,100 T800,100" stroke="#74A57F" strokeWidth="3" fill="none" className="animate-sway" />
          <path d="M0,200 Q150,150 300,200 T600,180 T800,200" stroke="#A7C4A0" strokeWidth="2" fill="none" />
          <path d="M0,300 Q250,280 500,320 T800,300" stroke="#74A57F" strokeWidth="2" fill="none" />
          <path d="M100,0 Q80,150 120,300 T100,600" stroke="#A7C4A0" strokeWidth="2" fill="none" />
          <path d="M400,0 Q350,200 420,400 T400,600" stroke="#74A57F" strokeWidth="3" fill="none" />
          <path d="M700,0 Q720,180 680,360 T700,600" stroke="#A7C4A0" strokeWidth="2" fill="none" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-cream-100 mb-4">
            The Tangled Undergrowth
          </h2>
          <p className="text-lg text-moss-300 max-w-2xl mx-auto">
            Without the right systems, businesses get lost in a maze of manual processes, scattered data, and endless busywork.
          </p>
        </div>

        {/* Pain Points */}
        <div className="grid md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className={`relative p-8 bg-forest-800/50 backdrop-blur-sm rounded-2xl border border-forest-700/50 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Thorn decoration */}
              <div className="absolute -top-3 -left-3 w-6 h-6 rotate-45 bg-bark-600" />
              <point.icon className="w-12 h-12 text-sage-400 mb-4" />
              <p className="text-xl text-cream-100 font-medium">{point.text}</p>
            </div>
          ))}
        </div>

        {/* Transition to light */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-3 text-sage-400">
            <Sun className="w-8 h-8 animate-pulse" />
            <span className="text-lg">But there's a clearing ahead...</span>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-100 to-transparent" />
    </section>
  );
}

// Approach Section (The Pinecrest Way)
function ApproachSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });

  const approaches = [
    {
      title: "ROOTS",
      subtitle: "Discovery & Understanding",
      description: "We dig deep to understand your workflows, challenges, and goals. Like roots seeking water, we find the source of inefficiency.",
      icon: Droplets,
      color: "bg-bark-500",
    },
    {
      title: "TRUNK",
      subtitle: "Build & Implement",
      description: "We build strong, reliable automation systems. A solid trunk that supports everything above—scalable, stable, and secure.",
      icon: TreePine,
      color: "bg-bark-600",
    },
    {
      title: "CANOPY",
      subtitle: "Growth & Flourishing",
      description: "Your business flourishes with time back. Like a full canopy reaching for the sun, watch your productivity soar.",
      icon: Sun,
      color: "bg-forest-600",
    },
  ];

  return (
    <section id="approach" ref={sectionRef} className="relative py-24 bg-cream-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4">
            The Pinecrest Way
          </h2>
          <p className="text-lg text-forest-700 max-w-2xl mx-auto">
            Our approach mirrors nature's wisdom—building from the ground up for lasting growth.
          </p>
        </div>

        {/* Tree Structure */}
        <div className="relative">
          {/* Central line (trunk) */}
          <div className={`absolute left-1/2 top-0 bottom-0 w-4 bg-bark-500 -translate-x-1/2 rounded-full transition-all duration-1000 origin-bottom ${isInView ? 'scale-y-100' : 'scale-y-0'}`} />

          {/* Approach Items */}
          <div className="space-y-12">
            {approaches.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-center gap-8 transition-all duration-700 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 200 + 300}ms` }}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className={`inline-block p-6 bg-cream-50 rounded-2xl leaf-shadow`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-full ${item.color}`}>
                        <item.icon className="w-6 h-6 text-cream-100" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-forest-900">{item.title}</h3>
                        <p className="text-sm text-forest-600">{item.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-forest-700">{item.description}</p>
                  </div>
                </div>

                {/* Center node */}
                <div className={`relative z-10 w-12 h-12 rounded-full ${item.color} flex items-center justify-center leaf-shadow shrink-0`}>
                  <item.icon className="w-6 h-6 text-cream-100" />
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.1 });

  const services = [
    {
      icon: Workflow,
      title: "Workflow Automation",
      tagline: "Clear the path",
      description: "Eliminate repetitive tasks and let your team focus on what matters most.",
    },
    {
      icon: Bot,
      title: "AI Agent Development",
      tagline: "Intelligent growth",
      description: "Custom AI assistants that learn, adapt, and handle complex tasks autonomously.",
    },
    {
      icon: Database,
      title: "Data Integration",
      tagline: "Connected roots",
      description: "Unify your scattered data sources into one cohesive, accessible system.",
    },
    {
      icon: Settings,
      title: "Process Optimization",
      tagline: "Nurture efficiency",
      description: "Analyze and streamline your operations for maximum productivity.",
    },
    {
      icon: FileText,
      title: "Document Processing",
      tagline: "Harvest insights",
      description: "Transform documents into structured data with intelligent extraction.",
    },
  ];

  return (
    <section id="services" ref={sectionRef} className="relative py-24 bg-moss-200 overflow-hidden">
      {/* Decorative leaves */}
      <div className="absolute top-10 left-10 opacity-20">
        <Leaf className="w-24 h-24 text-forest-700 animate-float-slow" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <Leaf className="w-32 h-32 text-forest-700 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4">
            Our Forest Ecosystem
          </h2>
          <p className="text-lg text-forest-700 max-w-2xl mx-auto">
            A complete suite of automation services, each designed to help your business thrive.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`nature-card group p-8 bg-cream-100 rounded-3xl leaf-shadow transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Leaf border decoration */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 60 60" className="w-full h-full text-sage-400">
                  <path d="M60 0 Q40 20 60 40" stroke="currentColor" strokeWidth="2" fill="none" />
                  <path d="M50 0 Q30 15 50 30" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
                </svg>
              </div>

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-forest-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-cream-100" />
                </div>
                <h3 className="text-xl font-bold text-forest-900 mb-2">{service.title}</h3>
                <p className="text-sm text-forest-600 font-medium mb-3">{service.tagline}</p>
                <p className="text-forest-700">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works Section (Growth Cycle)
function HowItWorksSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });

  const steps = [
    {
      icon: Sprout,
      phase: "SEED",
      title: "Discovery Call",
      description: "Plant the vision. We learn about your business, challenges, and goals.",
    },
    {
      icon: Leaf,
      phase: "SPROUT",
      title: "Process Mapping",
      description: "Design the system. We map your workflows and identify automation opportunities.",
    },
    {
      icon: TreePine,
      phase: "GROW",
      title: "Build & Implement",
      description: "Watch it flourish. We build and deploy your custom automation solutions.",
    },
    {
      icon: Trees,
      phase: "THRIVE",
      title: "Ongoing Optimization",
      description: "Evergreen results. Continuous improvement and support as your needs evolve.",
    },
  ];

  return (
    <section className="relative py-24 bg-cream-100 overflow-hidden">
      <div ref={sectionRef} className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4">
            The Growth Cycle
          </h2>
          <p className="text-lg text-forest-700 max-w-2xl mx-auto">
            From seed to thriving forest—here's how we help your business grow.
          </p>
        </div>

        {/* Circular/Ring Layout */}
        <div className="relative">
          {/* Tree rings background */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[1, 2, 3, 4].map((ring) => (
              <div
                key={ring}
                className={`absolute rounded-full border-2 border-bark-400/20 transition-all duration-1000 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                style={{
                  width: `${ring * 150 + 100}px`,
                  height: `${ring * 150 + 100}px`,
                  transitionDelay: `${ring * 200}ms`,
                }}
              />
            ))}
          </div>

          {/* Steps */}
          <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 150 + 300}ms` }}
              >
                <div className="relative inline-block mb-6">
                  {/* Ring around icon */}
                  <div className="absolute inset-0 rounded-full border-4 border-sage-400/30 scale-125" />
                  <div className={`w-20 h-20 rounded-full bg-forest-700 flex items-center justify-center leaf-shadow ${isInView ? 'animate-pulse-glow' : ''}`}>
                    <step.icon className="w-10 h-10 text-cream-100" />
                  </div>
                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-bark-600 text-cream-100 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <div className="text-sm font-bold text-sage-500 mb-2">{step.phase}</div>
                <h3 className="text-xl font-bold text-forest-900 mb-2">{step.title}</h3>
                <p className="text-forest-700">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ROI Calculator Section
function CalculatorSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });
  const [hoursPerWeek, setHoursPerWeek] = useState(20);
  const [hourlyCost, setHourlyCost] = useState(50);
  const [teamSize, setTeamSize] = useState(5);

  const weeklyHoursSaved = Math.round(hoursPerWeek * 0.7);
  const annualHoursSaved = weeklyHoursSaved * 52 * teamSize;
  const annualMoneySaved = annualHoursSaved * hourlyCost;

  const displayHours = useCounter(annualHoursSaved, 1500, isInView);
  const displayMoney = useCounter(annualMoneySaved, 1500, isInView);

  return (
    <section id="calculator" ref={sectionRef} className="relative py-24 bg-forest-900 overflow-hidden">
      {/* Tree ring decorations */}
      <div className="absolute top-10 right-10 opacity-10">
        <div className="w-40 h-40 rounded-full border-8 border-bark-400" />
        <div className="absolute inset-4 rounded-full border-4 border-bark-400" />
        <div className="absolute inset-8 rounded-full border-2 border-bark-400" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <div className={`text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-cream-100 mb-4">
            The Growth Calculator
          </h2>
          <p className="text-lg text-moss-300">
            See how much your business can grow with automation.
          </p>
        </div>

        <div className={`bg-bark-700/30 backdrop-blur-sm rounded-3xl p-8 md:p-12 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Sliders */}
          <div className="space-y-8 mb-12">
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-cream-100 font-medium flex items-center gap-2">
                  <Clock className="w-5 h-5 text-sage-400" />
                  Hours spent on manual tasks per week
                </label>
                <span className="text-sage-400 font-bold">{hoursPerWeek} hours</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <label className="text-cream-100 font-medium flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-sage-400" />
                  Average hourly cost
                </label>
                <span className="text-sage-400 font-bold">${hourlyCost}/hour</span>
              </div>
              <input
                type="range"
                min="20"
                max="150"
                step="5"
                value={hourlyCost}
                onChange={(e) => setHourlyCost(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <label className="text-cream-100 font-medium flex items-center gap-2">
                  <Users className="w-5 h-5 text-sage-400" />
                  Team size
                </label>
                <span className="text-sage-400 font-bold">{teamSize} people</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={teamSize}
                onChange={(e) => setTeamSize(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          {/* Results */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative bg-forest-800/50 rounded-2xl p-6 text-center overflow-hidden">
              {/* Tree ring effect */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-32 h-32 rounded-full border-4 border-sage-400" />
                <div className="absolute w-24 h-24 rounded-full border-2 border-sage-400" />
              </div>
              <div className="relative z-10">
                <Clock className="w-10 h-10 text-sage-400 mx-auto mb-3" />
                <div className="text-4xl md:text-5xl font-bold text-cream-100 mb-2">
                  {displayHours.toLocaleString()}
                </div>
                <p className="text-moss-300">Hours saved per year</p>
              </div>
            </div>

            <div className="relative bg-forest-800/50 rounded-2xl p-6 text-center overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-32 h-32 rounded-full border-4 border-sage-400" />
                <div className="absolute w-24 h-24 rounded-full border-2 border-sage-400" />
              </div>
              <div className="relative z-10">
                <DollarSign className="w-10 h-10 text-sage-400 mx-auto mb-3" />
                <div className="text-4xl md:text-5xl font-bold text-cream-100 mb-2">
                  ${displayMoney.toLocaleString()}
                </div>
                <p className="text-moss-300">Potential savings per year</p>
              </div>
            </div>
          </div>

          <p className="text-center text-moss-400 text-sm mt-6">
            *Based on 70% automation efficiency for repetitive tasks
          </p>
        </div>
      </div>
    </section>
  );
}

// Results Section
function ResultsSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });

  const stats = [
    { value: "12,000+", label: "Hours returned to the wild", icon: Clock },
    { value: "50+", label: "Businesses thriving", icon: Building2 },
    { value: "3.5x", label: "Average growth achieved", icon: TrendingUp },
  ];

  const testimonials = [
    {
      quote: "Pinecrest transformed our operations. What used to take days now happens automatically. We finally have time to focus on growth.",
      author: "Sarah Chen",
      role: "Operations Director, TechFlow",
    },
    {
      quote: "The ROI was immediate. Within weeks, our team was spending 80% less time on data entry and more time with clients.",
      author: "Marcus Rodriguez",
      role: "CEO, Coastal Legal",
    },
  ];

  return (
    <section id="results" ref={sectionRef} className="relative py-24 bg-moss-200 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4">
            The Flourishing Forest
          </h2>
          <p className="text-lg text-forest-700 max-w-2xl mx-auto">
            Real results from businesses that chose to grow with Pinecrest.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`relative text-center p-8 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Tree representation */}
              <div className="relative inline-block mb-4">
                <div
                  className="w-4 bg-bark-500 mx-auto rounded-t-sm transition-all duration-1000"
                  style={{
                    height: isInView ? `${60 + index * 20}px` : '0px',
                    transitionDelay: `${index * 200 + 500}ms`
                  }}
                />
                <div
                  className={`absolute -top-8 left-1/2 -translate-x-1/2 transition-all duration-700 ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                  style={{ transitionDelay: `${index * 200 + 800}ms` }}
                >
                  <stat.icon className="w-12 h-12 text-forest-700" />
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-forest-900 mb-2">{stat.value}</div>
              <p className="text-forest-700">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-8 bg-cream-100 rounded-3xl leaf-shadow transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150 + 400}ms` }}
            >
              {/* Leaf decoration */}
              <Leaf className="absolute top-4 right-4 w-8 h-8 text-sage-400/30" />

              <p className="text-lg text-forest-800 mb-6 italic">"{testimonial.quote}"</p>
              <div>
                <p className="font-bold text-forest-900">{testimonial.author}</p>
                <p className="text-sm text-forest-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Industries Section
function IndustriesSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });

  const industries = [
    { icon: Heart, name: "Healthcare", tagline: "Healing with efficiency" },
    { icon: Scale, name: "Legal", tagline: "Justice, streamlined" },
    { icon: Building2, name: "Finance", tagline: "Numbers that work for you" },
    { icon: ShoppingCart, name: "E-commerce", tagline: "Scale without limits" },
    { icon: Home, name: "Real Estate", tagline: "Close deals faster" },
    { icon: Cog, name: "Operations", tagline: "Smooth as nature intended" },
  ];

  return (
    <section className="relative py-24 bg-cream-100 overflow-hidden">
      <div ref={sectionRef} className="max-w-6xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4">
            Our Ecosystem
          </h2>
          <p className="text-lg text-forest-700 max-w-2xl mx-auto">
            Automation solutions tailored for every industry in our forest.
          </p>
        </div>

        {/* Circular arrangement */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`group text-center p-6 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative inline-block mb-4">
                {/* Organic circle */}
                <div className="w-24 h-24 rounded-full bg-moss-200 flex items-center justify-center group-hover:bg-forest-700 transition-colors duration-300 leaf-shadow group-hover:scale-110">
                  <industry.icon className="w-10 h-10 text-forest-700 group-hover:text-cream-100 transition-colors" />
                </div>
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-full bg-forest-600/20 scale-0 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              </div>
              <h3 className="font-bold text-forest-900 mb-1">{industry.name}</h3>
              <p className="text-sm text-forest-600 opacity-0 group-hover:opacity-100 transition-opacity">{industry.tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// About/Philosophy Section
function PhilosophySection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });

  const values = [
    { icon: Droplets, title: "Reliability", description: "Deep roots that weather any storm" },
    { icon: Sun, title: "Innovation", description: "Branches reaching for new heights" },
    { icon: Trees, title: "Partnership", description: "An interconnected forest ecosystem" },
  ];

  return (
    <section className="relative py-24 bg-forest-900 overflow-hidden">
      {/* Misty forest background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-800/50 to-forest-900" />

      <div ref={sectionRef} className="relative z-10 max-w-6xl mx-auto px-4">
        <div className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <TreePine className="w-16 h-16 text-sage-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-cream-100 mb-6 leading-relaxed">
            At Pinecrest, we believe the best technology works like nature—
            <span className="text-sage-400">effortlessly, intelligently, and always growing.</span>
          </h2>
          <p className="text-lg text-moss-300">
            We're not just automation engineers—we're cultivators of efficiency, helping businesses flourish by removing the weeds of manual work and nurturing systems that grow stronger over time.
          </p>
        </div>

        {/* Core Values */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className={`text-center p-6 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-forest-700/50 flex items-center justify-center mx-auto mb-4">
                <value.icon className="w-8 h-8 text-sage-400" />
              </div>
              <h3 className="text-xl font-bold text-cream-100 mb-2">{value.title}</h3>
              <p className="text-moss-300">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.1 });
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How long does it take to implement an automation solution?",
      answer: "Most projects take 2-6 weeks from discovery to deployment, depending on complexity. We focus on delivering value quickly, often starting with quick wins that show immediate ROI while building toward more comprehensive solutions."
    },
    {
      question: "Will automation replace my team members?",
      answer: "Our goal is to augment your team, not replace them. Automation handles the repetitive, time-consuming tasks so your people can focus on higher-value work that requires human creativity, judgment, and relationship-building."
    },
    {
      question: "What systems can you integrate with?",
      answer: "We work with virtually any modern software system—CRMs, ERPs, accounting software, communication tools, databases, and custom applications. If it has an API or can be accessed digitally, we can likely integrate it."
    },
    {
      question: "How do you ensure our data stays secure?",
      answer: "Security is foundational to everything we build. We follow industry best practices, use encrypted connections, implement proper access controls, and can work within your existing security framework. We're happy to sign NDAs and comply with your security requirements."
    },
    {
      question: "What ongoing support do you provide?",
      answer: "We offer various support packages from monitoring and maintenance to continuous optimization. Our goal is to build systems that run reliably, but we're always here when you need adjustments or want to expand your automation capabilities."
    },
  ];

  return (
    <section id="faq" ref={sectionRef} className="relative py-24 bg-moss-200 overflow-hidden">
      <div className="max-w-3xl mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4">
            Trail Markers
          </h2>
          <p className="text-lg text-forest-700">
            Common questions from fellow travelers on the path to automation.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-cream-100 rounded-2xl overflow-hidden leaf-shadow transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-4">
                  {/* Trail marker icon */}
                  <div className="w-8 h-8 rounded-lg bg-bark-500 flex items-center justify-center shrink-0">
                    <Mountain className="w-4 h-4 text-cream-100" />
                  </div>
                  <span className="font-semibold text-forest-900">{faq.question}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-forest-600 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                />
              </button>
              <div className={`accordion-content ${openIndex === index ? 'open' : ''}`}>
                <div className="px-6 pb-5 pl-18">
                  <div className="ml-12 text-forest-700 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const [sectionRef, isInView] = useInView({ threshold: 0.2 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 bg-cream-100 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        <div className={`text-center mb-12 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4">
            Ready to Let Your Business Grow Wild?
          </h2>
          <p className="text-lg text-forest-700">
            Take the first step toward natural, effortless automation.
          </p>
        </div>

        <div className={`bg-bark-700/10 rounded-3xl p-8 md:p-12 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle2 className="w-16 h-16 text-forest-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-forest-900 mb-2">Seed Planted!</h3>
              <p className="text-forest-700">We'll be in touch soon to start growing together.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-forest-700 mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-cream-100 border-2 border-moss-300 focus:border-forest-600 focus:outline-none transition-colors text-forest-900"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-cream-100 border-2 border-moss-300 focus:border-forest-600 focus:outline-none transition-colors text-forest-900"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-forest-700 mb-2">How can we help you grow?</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-cream-100 border-2 border-moss-300 focus:border-forest-600 focus:outline-none transition-colors resize-none text-forest-900"
                  placeholder="Tell us about your automation challenges..."
                />
              </div>
              <button
                type="submit"
                className="wood-button w-full md:w-auto bg-bark-600 text-cream-100 px-8 py-4 rounded-full text-lg font-medium flex items-center justify-center gap-2 hover:bg-bark-500"
              >
                <Send className="w-5 h-5" />
                Plant the Seed
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="relative bg-forest-900 pt-16 pb-8 overflow-hidden">
      {/* Forest silhouette */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 200" className="w-full" preserveAspectRatio="none">
          <path
            fill="#1B4332"
            fillOpacity="0.3"
            d="M0,200 L0,120
               L60,120 L80,60 L100,120
               L160,120 L190,40 L220,120
               L280,120 L300,80 L320,120
               L400,120 L440,30 L480,120
               L560,120 L600,70 L640,120
               L720,120 L760,50 L800,120
               L880,120 L920,60 L960,120
               L1040,120 L1080,40 L1120,120
               L1200,120 L1240,70 L1280,120
               L1360,120 L1400,50 L1440,120
               L1440,200 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <TreePine className="w-8 h-8 text-sage-400" />
              <span className="text-xl font-semibold text-cream-100">Pinecrest AI</span>
            </div>
            <p className="text-moss-300 mb-4 max-w-sm">
              Cultivating automation, naturally. We help businesses grow by removing the weeds of manual work.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-forest-700 transition-colors">
                <Linkedin className="w-5 h-5 text-sage-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-forest-700 transition-colors">
                <Twitter className="w-5 h-5 text-sage-400" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-forest-700 transition-colors">
                <Github className="w-5 h-5 text-sage-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-cream-100 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Services', 'About', 'Results', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-moss-300 hover:text-sage-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-cream-100 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-moss-300">
                <Mail className="w-4 h-4 text-sage-400" />
                hello@pinecrest.ai
              </li>
              <li className="flex items-center gap-2 text-moss-300">
                <Phone className="w-4 h-4 text-sage-400" />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-moss-300">
                <MapPin className="w-4 h-4 text-sage-400" />
                San Francisco, CA
              </li>
            </ul>
          </div>
        </div>

        {/* Branch divider */}
        <div className="branch-divider mb-8" />

        {/* Copyright */}
        <div className="text-center text-moss-400 text-sm">
          <p>&copy; 2025 Pinecrest AI - Cultivating automation, naturally.</p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-cream-100">
      <FallingLeaves />
      <Navigation />
      <main>
        <HeroSection />
        <div className="branch-divider" />
        <ProblemSection />
        <ApproachSection />
        <div className="branch-divider bg-moss-200" />
        <ServicesSection />
        <HowItWorksSection />
        <div className="branch-divider" />
        <CalculatorSection />
        <ResultsSection />
        <IndustriesSection />
        <PhilosophySection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
