import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Globe, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';

const CONTACT_INFO = [
  {
    icon: <Mail className="text-accentCyan" size={20} />,
    title: "Email",
    value: "varunbhalerao028@gmail.com",
    href: "mailto:varunbhalerao028@gmail.com"
  },
  {
    icon: <Phone className="text-accentPurple" size={20} />,
    title: "Phone",
    value: "+91 8799968730",
    href: "tel:+918799968730"
  },
  {
    icon: <MapPin className="text-pink-500" size={20} />,
    title: "Location",
    value: "Remote, Maharashtra, India",
    href: null
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email address";
    }
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      try {
        // We use Web3Forms (a free frontend email API service) to route contact details to your inbox
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: "YOUR_WEB3FORMS_ACCESS_KEY", // <-- Paste your Web3Forms Access Key here!
            name: formData.name,
            email: formData.email,
            subject: formData.subject || `Portfolio Connection from ${formData.name}`,
            message: formData.message
          })
        });

        const result = await response.json();

        if (result.success) {
          setSubmitSuccess(true);
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTimeout(() => setSubmitSuccess(false), 5000);
        } else {
          console.error("Submit Error:", result);
          alert("There was an issue sending the message. Please email varunbhalerao028@gmail.com directly!");
        }
      } catch (error) {
        console.error("Connection Error:", error);
        alert("Failed to connect to the email server. Please check your network or send an email directly.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section 
      id="contact" 
      className="relative py-24 max-w-7xl mx-auto px-6 md:px-12 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-glow-purple rounded-full blur-[120px] opacity-15 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-glow-cyan rounded-full blur-[120px] opacity-15 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accentCyan font-mono mb-2"
        >
          Connect
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight uppercase"
        >
          Get In Touch
        </motion.h2>
        
        <div className="w-16 h-1 bg-gradient-to-r from-indigoDefault to-accentCyan rounded-full mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Side: Contact Cards & Socials */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col justify-between"
        >
          <div className="text-left space-y-6">
            <h3 className="font-heading font-bold text-2xl text-white mb-2 uppercase">
              Let's create something together
            </h3>
            <p className="text-textSecondary text-sm md:text-base leading-relaxed mb-6">
              Have an idea, project, or full-time position available? Reach out directly or send a message through the contact form. I respond as quickly as possible.
            </p>

            {/* Info Items */}
            <div className="space-y-4">
              {CONTACT_INFO.map((info) => {
                const element = (
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-accentCyan/20 hover:bg-white/[0.03] transition-all duration-300">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 flex-shrink-0">
                      {info.icon}
                    </div>
                    <div className="text-left">
                      <p className="text-textSecondary text-[10px] uppercase font-mono tracking-wider">{info.title}</p>
                      <p className="text-white text-xs md:text-sm font-medium break-all">{info.value}</p>
                    </div>
                  </div>
                );

                return info.href ? (
                  <a key={info.title} href={info.href} className="block cursor-pointer">
                    {element}
                  </a>
                ) : (
                  <div key={info.title}>{element}</div>
                );
              })}
            </div>
          </div>

          {/* Socials Connection */}
          <div className="text-left mt-8 pt-8 border-t border-white/5">
            <p className="text-textSecondary text-xs font-mono uppercase tracking-widest mb-4">Follow & connect</p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/varun07bhalerao"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                title="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="[ADD_LINKEDIN_URL]"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                title="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://creaspace.in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 hover:border-accentCyan/30 text-textSecondary hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                title="Creā Space Portfolio"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 h-full relative">
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit} 
                  className="space-y-6 text-left"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-mono text-textSecondary uppercase tracking-wider">Your Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        className={`form-input ${errors.name ? 'border-red-500/50 focus:border-red-500/50' : ''}`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-xs font-mono mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-mono text-textSecondary uppercase tracking-wider">Your Email *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`form-input ${errors.email ? 'border-red-500/50 focus:border-red-500/50' : ''}`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs font-mono mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-mono text-textSecondary uppercase tracking-wider">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Collaboration opportunity"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-mono text-textSecondary uppercase tracking-wider">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`form-input resize-none ${errors.message ? 'border-red-500/50 focus:border-red-500/50' : ''}`}
                      placeholder="Hi Varun, let's discuss..."
                    />
                    {errors.message && <p className="text-red-500 text-xs font-mono mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full flex items-center justify-center gap-2 text-white text-sm md:text-base cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed py-3.5"
                  >
                    <span>{isSubmitting ? "Sending Connection..." : "Send Message"}</span>
                    <Send size={16} className={isSubmitting ? "animate-pulse" : ""} />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center h-full py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-6 shadow-glow-cyan/5">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-white mb-2 uppercase">
                    Message Sent!
                  </h3>
                  <p className="text-textSecondary text-sm max-w-sm leading-relaxed mb-6">
                    Thank you for reaching out. Your message has been received, and I'll get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="btn-secondary text-xs cursor-pointer py-2 px-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
