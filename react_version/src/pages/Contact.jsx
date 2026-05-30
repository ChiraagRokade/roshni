import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    
    if (!name || !email || !subject || !message) {
      setError('All fields are required.');
      return;
    }

    // Simulate API Form Submission (equivalent to old mail.php)
    console.log('Contact Query Form Submitted:', formData);
    setSubmitted(true);
    setError('');
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl space-y-10">
        
        {/* Page Title */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-2">
            Contact Us
          </h1>
          <div className="h-1.5 w-16 bg-brand-primary mx-auto rounded"></div>
        </div>

        {/* Embedded Map */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-premium border border-slate-100 p-2 h-96">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15134.280410745301!2d73.9233115!3d18.5031221!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xc8cca330e1fdb6f0!2sRoshni%20Paramedical%20Institute!5e0!3m2!1sen!2sin!4v1644793321946!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            title="Roshni Paramedical Institute Map"
            className="rounded-xl"
          ></iframe>
        </div>

        {/* Info & Queries Block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Query Form */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-premium border border-slate-100 p-6 md:p-8 text-left">
            <h3 className="text-xl font-extrabold text-brand-primary border-b-2 border-brand-accent/20 pb-3 mb-6">
              Send a Query
            </h3>

            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle className="text-emerald-500 mx-auto" size={56} />
                <h4 className="text-2xl font-bold text-brand-navy">Message Sent!</h4>
                <p className="text-slate-600 text-sm max-w-sm mx-auto">
                  Thank you for reaching out. We have received your query and will reply to your email shortly.
                </p>
                <button
                  onClick={handleReset}
                  className="bg-brand-primary hover:bg-brand-accent text-white font-bold py-2 px-6 rounded-lg text-xs transition-colors transition-premium shadow"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-semibold">
                    {error}
                  </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy mb-1.5 uppercase tracking-wider">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-brand-primary hover:bg-brand-accent text-white font-extrabold py-2.5 px-6 rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-colors transition-premium cursor-pointer"
                >
                  <Send size={14} /> Send Message
                </button>
              </form>
            )}
          </div>

          {/* Quick Details Cards */}
          <div className="space-y-6 text-left">
            <div className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 space-y-4">
              <div className="flex gap-3.5 items-start">
                <div className="bg-brand-primary/10 p-2.5 rounded-lg text-brand-primary">
                  <MapPin size={22} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">Address</h4>
                  <p className="text-xs text-slate-650 leading-relaxed text-justify">
                    106A, 2nd Floor, Maharashtra Electronics Corporation, below Samsung Mobile Service Centre, Hadapsar, Solapur - Pune Hwy, Pune, Maharashtra 411028
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 space-y-4">
              <div className="flex gap-3.5 items-start">
                <div className="bg-brand-primary/10 p-2.5 rounded-lg text-brand-primary">
                  <Phone size={20} />
                </div>
                <div className="space-y-1 text-slate-650">
                  <h4 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">Call Us</h4>
                  <p className="text-xs font-bold">
                    <a href="tel:+919209099971" className="hover:text-brand-primary transition-colors">
                      +91 9209099971
                    </a>
                  </p>
                  <p className="text-xs font-bold">
                    <a href="tel:+918686897474" className="hover:text-brand-primary transition-colors">
                      +91 8686897474
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 space-y-4">
              <div className="flex gap-3.5 items-start">
                <div className="bg-brand-primary/10 p-2.5 rounded-lg text-brand-primary">
                  <Mail size={20} />
                </div>
                <div className="space-y-1 text-slate-650">
                  <h4 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider">Email Support</h4>
                  <p className="text-xs font-bold">
                    <a href="mailto:roshniparame@gmail.com" className="hover:text-brand-primary transition-colors">
                      roshniparame@gmail.com
                    </a>
                  </p>
                  <p className="text-xs font-bold">
                    <a href="mailto:admission@roshniparamedical.com" className="hover:text-brand-primary transition-colors">
                      admission@roshniparamedical.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
