
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Layout, 
  Zap, 
  TrendingUp, 
  Mail, 
  Phone, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Menu,
  X,
  MousePointerClick
} from 'lucide-react';

/** 
 * Components 
 */

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex-shrink-0">
          <span className={`text-xl font-extrabold tracking-tighter ${isScrolled ? 'text-indigo-900' : 'text-slate-900'}`}>
            ARSMANE<span className="text-orange-500">.</span>
          </span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="text-slate-600 hover:text-indigo-900 font-medium transition-colors">About</a>
          <a href="#how-it-works" className="text-slate-600 hover:text-indigo-900 font-medium transition-colors">Process</a>
          <a href="#assessment" className="bg-indigo-900 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-indigo-800 transition-all transform hover:scale-105 active:scale-95">
            Free Assessment
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-fade-in-up">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-slate-600 font-medium">About</a>
            <a href="#how-it-works" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-slate-600 font-medium">Process</a>
            <a href="#assessment" onClick={() => setIsOpen(false)} className="block px-3 py-4 bg-indigo-900 text-white font-bold rounded-lg mx-4 mb-2">
              Free Assessment
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[60%] bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-[10%] left-[-5%] w-[30%] h-[50%] bg-orange-50 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
          </span>
          <span>Now Accepting New Projects for 2026</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Your Website Is Costing You Customers — <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-900">ARSMANE BRANDS VENTURES</span> Fixes That
        </h1>
        
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          We help businesses turn slow, outdated, and underperforming websites into fast, modern, conversion-focused digital assets. Get a FREE professional website assessment and discover exactly what’s holding your site back.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <a href="#assessment" className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold rounded-xl shadow-lg shadow-orange-500/20 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center group">
            Get My Free Website Assessment
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#how-it-works" className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 text-lg font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center">
            How It Works
          </a>
        </div>

        {/* Social proof icons below hero */}
        <div className="mt-16 pt-10 border-t border-slate-100 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
          <div className="font-bold text-xl text-slate-400">TRUSTED BY INNOVATORS</div>
          {/* Using placeholder names to simulate logos */}
          <div className="text-2xl font-black text-slate-300">TECHGROW</div>
          <div className="text-2xl font-black text-slate-300">VANTAGE</div>
          <div className="text-2xl font-black text-slate-300">NEXUS</div>
          <div className="text-2xl font-black text-slate-300">ZENITH</div>
        </div>
      </div>
    </section>
  );
};

const TrustValue = () => {
  const benefits = [
    "Identify hidden design & performance issues",
    "Improve website speed and mobile experience",
    "Increase conversions and customer trust",
    "Get clear, actionable solutions — not guesswork",
    "Built with modern UI/UX & SEO best practices"
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
              Why Businesses Choose ARSMANE BRANDS VENTURES
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              We don't just build websites; we build growth engines. Our analytical approach ensures every pixel serves a purpose.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="text-emerald-500 mr-3 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-700 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 w-full grid grid-cols-2 gap-4">
            <div className="bg-indigo-900 rounded-2xl p-6 text-white flex flex-col justify-between h-48">
              <Zap className="text-orange-400" size={32} />
              <div>
                <div className="text-3xl font-bold">2.4x</div>
                <div className="text-indigo-200 text-sm">Average Speed Increase</div>
              </div>
            </div>
            <div className="bg-orange-500 rounded-2xl p-6 text-white flex flex-col justify-between h-48 transform translate-y-6">
              <TrendingUp size={32} />
              <div>
                <div className="text-3xl font-bold">45%</div>
                <div className="text-orange-100 text-sm">Avg Conversion Lift</div>
              </div>
            </div>
            <div className="bg-slate-900 rounded-2xl p-6 text-white flex flex-col justify-between h-48">
              <ShieldCheck className="text-emerald-400" size={32} />
              <div>
                <div className="text-3xl font-bold">100%</div>
                <div className="text-slate-400 text-sm">Secure & Compliant</div>
              </div>
            </div>
            <div className="bg-indigo-50 rounded-2xl p-6 text-indigo-900 flex flex-col justify-between h-48 transform translate-y-6">
              <Layout size={32} />
              <div>
                <div className="text-3xl font-bold">UI/UX</div>
                <div className="text-indigo-400 text-sm">Strategic Design</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const pillars = [
    { title: "Strategic Web Design", desc: "Design that aligns with your brand goals and user needs.", icon: Layout },
    { title: "User Experience (UX/UI)", desc: "Intuitive interfaces that guide visitors toward action.", icon: MousePointerClick },
    { title: "Performance Optimization", desc: "Lightning-fast load times for better SEO and retention.", icon: Zap },
    { title: "Conversion-Driven Layouts", desc: "Layouts specifically engineered to boost sales.", icon: TrendingUp },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-4">The ARSMANE Approach</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">
            We Don’t Just Design Websites — We Solve Business Problems
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-600">
            At ARSMANE BRANDS VENTURES, we specialize in creating high-impact websites that look professional, load fast, and convert visitors into customers. Every project is built with long-term business growth in mind.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all group">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <pillar.icon size={24} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{pillar.title}</h4>
              <p className="text-slate-600">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-12">Trusted to Transform Underperforming Websites</h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 md:p-12 rounded-3xl relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-indigo-600 p-3 rounded-full">
              <Star className="text-white fill-current" size={32} />
            </div>
            
            <p className="text-xl md:text-2xl italic mb-8 leading-relaxed text-slate-200">
              “ARSMANE BRANDS VENTURES helped us redesign our website and improve our online presence. The difference was immediate. Our bounce rates dropped and sales leads skyrocketed within the first month.”
            </p>
            
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-slate-600 rounded-full mb-4 flex items-center justify-center font-bold text-2xl">J</div>
              <div className="font-bold text-lg">James Wilson</div>
              <div className="text-indigo-400">CEO, TechVantage Systems</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-12">
          {["Professional approach", "Conversion-focused design", "Reliable support"].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-2 text-indigo-200 bg-indigo-500/10 px-4 py-2 rounded-full border border-indigo-500/20">
              <Star size={16} className="fill-current text-orange-400" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AssessmentForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="assessment" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Request Your <span className="text-indigo-600 underline decoration-orange-400 underline-offset-8">FREE</span> Website Assessment
            </h2>
            <p className="text-xl text-slate-600 mb-8">
              Find out exactly why your website isn’t performing — and what to do about it. Our experts will manually review your site and send you a video walkthrough of improvement areas.
            </p>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-emerald-100 text-emerald-600 p-2 rounded-lg mr-4">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">100% Confidential</h4>
                  <p className="text-slate-500">Your site data is only shared with our analysis team.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg mr-4">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Detailed Report</h4>
                  <p className="text-slate-500">Get a PDF & video breakdown within 48 hours.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-indigo-100 border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-indigo-600"></div>
              
              {submitted ? (
                <div className="text-center py-12 animate-fade-in-up">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h3>
                  <p className="text-slate-600">We're sharpening our tools to analyze your site. You'll hear from us within 48 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input 
                      required 
                      type="email" 
                      placeholder="john@company.com" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Website URL</label>
                    <input 
                      required 
                      type="url" 
                      placeholder="https://www.yourwebsite.com" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                    />
                  </div>
                  <button 
                    disabled={loading}
                    type="submit" 
                    className="w-full py-5 bg-indigo-900 hover:bg-slate-900 text-white text-lg font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center disabled:opacity-70 group"
                  >
                    {loading ? (
                      <span className="inline-block w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <>
                        Analyze My Website Now
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400 flex items-center justify-center">
                    <ShieldCheck size={14} className="mr-1" />
                    🔒 No spam. No obligation. Your information is 100% secure.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { number: "01", title: "Submit Your Website", desc: "Fill out our quick form to tell us about your current digital presence." },
    { number: "02", title: "Expert Analysis", desc: "We manually analyze your design, speed, mobile usability & conversion path." },
    { number: "03", title: "Receive Your Plan", desc: "Get a clear improvement plan and expert insights you can act on immediately." },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">How ARSMANE BRANDS VENTURES Helps You Grow</h2>
        <p className="text-lg text-slate-600 mb-16 max-w-2xl mx-auto">
          We’ve streamlined our process to give you value before you ever spend a dime. No pressure. Just expert insight.
        </p>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 translate-y-[-50%]"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center group">
              <div className="w-16 h-16 bg-white border-2 border-slate-200 text-indigo-600 font-bold text-2xl rounded-full flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all shadow-md">
                {step.number}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h4>
              <p className="text-slate-600 px-4">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with Gradient */}
      <div className="absolute inset-0 bg-indigo-900">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 text-white">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">
          Don’t Let a Weak Website Cost You Another Customer
        </h2>
        <p className="text-xl text-indigo-100 mb-12 max-w-2xl mx-auto">
          Your website should work for your business, not against it. Start with a free professional assessment today and see the difference a strategic design makes.
        </p>
        <a href="#assessment" className="inline-flex items-center px-10 py-5 bg-orange-500 hover:bg-orange-600 text-white text-xl font-bold rounded-2xl shadow-2xl shadow-orange-900/50 transition-all transform hover:scale-105 active:scale-95 animate-pulse">
          Get My Free Assessment Today
          <ArrowRight className="ml-3" size={24} />
        </a>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-extrabold text-white mb-6 block">
              ARSMANE<span className="text-orange-500">.</span>
            </span>
            <p className="text-lg text-slate-400 max-w-md mb-8">
              Transforming businesses through strategic web design and performance engineering. We help brands win in the digital economy.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Mail className="text-orange-500 mr-3 mt-1 flex-shrink-0" size={18} />
                <span>info@arsmanebrandsventures.com</span>
              </li>
              <li className="flex items-start">
                <Phone className="text-orange-500 mr-3 mt-1 flex-shrink-0" size={18} />
                <span>+234 911 012 0261</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#assessment" className="hover:text-white transition-colors">Free Assessment</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ARSMANE BRANDS VENTURES. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustValue />
        <About />
        <SocialProof />
        <HowItWorks />
        <AssessmentForm />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
