import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, ArrowRight, Send, User, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/BrandIcons';

export default function Contact() {
  const { setCursorType } = useApp();
  const { profile } = portfolioData;

  // Form state
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitted(true);
    triggerConfetti();
    // Reset form after success
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitted(false);
    }, 4000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#3B82F6', '#7C3AED', '#60A5FA', '#FFFFFF']
    });
  };

  const contactLinks = [
    {
      id: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      desc: 'Send a detailed project proposal or query.'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'mohammedanas',
      href: profile.linkedinUrl,
      icon: Linkedin,
      desc: 'Connect for professional networking and collaboration.'
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'anassan05',
      href: profile.githubUrl,
      icon: Github,
      desc: 'Explore open-source projects and contributions.'
    },
    {
      id: 'resume',
      label: 'Resume',
      value: 'Download PDF',
      href: '/Anas_Resume_.pdf',
      icon: FileText,
      desc: 'Download my comprehensive technical resume.'
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 relative border-t border-border bg-dark-bg overflow-hidden">
      
      {/* Background glowing spheres */}
      <div className="absolute top-[40%] left-[5%] w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-96 h-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Core CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 sm:p-12 md:p-16 rounded-3xl border border-border text-center relative overflow-hidden"
        >
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.015)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">
              Get in Touch
            </span>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight">
              Let's Build Something <span className="text-gradient">Amazing Together</span>
            </h2>
            
            <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
              Interested in collaborating? I'm always open to discussing new projects, AI/ML innovations, and exciting opportunities. Reach out via form or email!
            </p>
          </div>
        </motion.div>

        {/* Contact Form + Links Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-border">
              <h3 className="text-lg font-display font-bold text-white mb-6">Send a Message</h3>
              
              {isSubmitted ? (
                <div className="text-center py-12 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-green-400" />
                  </div>
                  <h4 className="text-lg font-display font-semibold text-white">Message Sent!</h4>
                  <p className="text-sm text-secondary-text">Thank you for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-mono font-semibold text-secondary-text uppercase tracking-wider block mb-2">
                      Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-text" />
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full pl-10 pr-4 py-3 bg-secondary-bg border border-border rounded-xl text-sm text-white placeholder:text-muted-text focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-mono font-semibold text-secondary-text uppercase tracking-wider block mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-text" />
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full pl-10 pr-4 py-3 bg-secondary-bg border border-border rounded-xl text-sm text-white placeholder:text-muted-text focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="text-xs font-mono font-semibold text-secondary-text uppercase tracking-wider block mb-2">
                      Message
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-muted-text" />
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell me about your project..."
                        className="w-full pl-10 pr-4 py-3 bg-secondary-bg border border-border rounded-xl text-sm text-white placeholder:text-muted-text focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                      />
                    </div>
                    {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                    className="w-full inline-flex items-center justify-center text-sm font-semibold text-white bg-primary hover:bg-blue-600 px-6 py-3.5 rounded-xl transition-all duration-300 transform hover:scale-[1.01] shadow-lg shadow-primary/20 cursor-none"
                  >
                    Send Message
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Channel Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {contactLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  target={link.id !== 'email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                  className="glass-panel glass-panel-hover p-5 rounded-2xl border border-border hover:border-primary/25 cursor-none text-left flex items-start space-x-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/5 border border-border flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary/20 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-grow min-w-0">
                    <h4 className="text-sm font-display font-semibold text-white mb-0.5 group-hover:text-primary transition-colors truncate">
                      {link.value}
                    </h4>
                    <p className="text-[11px] text-muted-text leading-relaxed">
                      {link.desc}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
