import React, { useState } from 'react';
import { X, CheckCircle, Send } from 'lucide-react';

export default function EnquiryModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mob: '',
    programme: '',
    state: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, mob, programme, state } = formData;
    
    if (!name || !email || !mob || !programme || !state) {
      setError('Please fill in all required fields.');
      return;
    }
    
    // Simulate API form submission (equivalent to old maill.php)
    console.log('Enquiry Form Submitted:', formData);
    setSubmitted(true);
    setError('');
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', mob: '', programme: '', state: '' });
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 modal-overlay-fade"
        onClick={handleReset}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden z-10 transform transition-all transition-premium">
        
        {/* Header */}
        <div className="bg-brand-navy p-4 flex justify-between items-center text-white">
          <h3 className="text-lg font-bold text-brand-accent">Admission Enquiry Form</h3>
          <button 
            onClick={handleReset}
            className="text-gray-300 hover:text-white transition-colors"
            id="close-enquiry-modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle className="text-emerald-500 mx-auto mb-4" size={60} />
              <h4 className="text-2xl font-bold text-brand-navy mb-2">Thank You!</h4>
              <p className="text-gray-600 mb-6">
                Your enquiry has been received successfully. Our admission cell will contact you shortly.
              </p>
              <button
                onClick={handleReset}
                className="bg-brand-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-accent transition-colors transition-premium shadow-md"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-semibold">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-semibold text-brand-navy mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-navy mb-1">
                  Email Address <span className="text-red-500">*</span>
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

              <div>
                <label className="block text-sm font-semibold text-brand-navy mb-1">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="mob"
                  value={formData.mob}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-navy mb-1">
                  Desired Programme <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="programme"
                  value={formData.programme}
                  onChange={handleChange}
                  placeholder="e.g. CMLT, DMLT, B.MLT"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-navy mb-1">
                  State of Residence <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter your state"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all"
                  required
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-brand-primary text-white font-bold py-2.5 rounded-lg hover:bg-brand-accent transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Send size={16} /> Submit Enquiry
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
