import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  MessageSquare,
  CheckCircle2,
  ExternalLink,
  Zap,
  Building
} from 'lucide-react';
import { STORE_BRANCHES } from '../data/mockData';

interface ContactSectionProps {
  onShowToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'product-inquiry',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    setIsSubmitted(true);
    onShowToast('Thank you! Your message has been sent to our Dubai Concierge team.');
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'product-inquiry',
        message: '',
      });
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact-section" className="py-16 bg-[#0a192f] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00d2ff]">
            Get in Touch • Dubai Concierge
          </span>
          <h2 className="text-3xl font-extrabold text-white mt-1">
            Visit Our Dubai Flagships or Connect Online
          </h2>
          <p className="text-sm text-slate-300 mt-2 font-normal">
            Speak with an authorized product specialist for pre-order reservations, corporate tech procurement, or express 2-hour dispatch questions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 3 Dubai Showrooms */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
              <Building className="w-5 h-5 text-[#00d2ff]" />
              <span>Simsim! Electronics Dubai Showrooms</span>
            </h3>

            <div className="space-y-4">
              {STORE_BRANCHES.map((branch) => (
                <div
                  key={branch.id}
                  id={`branch-card-${branch.id}`}
                  className="bg-[#162a4a] rounded-2xl p-5 border border-slate-700 hover:border-[#00d2ff]/50 transition-colors shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <span>{branch.name}</span>
                    </h4>
                    <span className="px-2.5 py-0.5 bg-[#0a192f] text-[#00d2ff] border border-[#00d2ff]/30 text-[10px] font-bold rounded-full w-fit">
                      Express Pickup Ready
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#00d2ff] shrink-0 mt-0.5" />
                      <span>{branch.location} • {branch.address}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{branch.timing}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/80">
                      <div className="flex items-center gap-2 text-slate-300 font-semibold">
                        <Phone className="w-4 h-4 text-emerald-400" />
                        <span>{branch.phone}</span>
                      </div>

                      <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#00d2ff] hover:text-[#38ddff] font-semibold flex items-center gap-1 hover:underline"
                      >
                        <span>Open in Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp Action banner */}
            <div className="bg-[#162a4a] rounded-2xl p-4 border border-emerald-500/40 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold">
                  <MessageSquare className="w-5 h-5 fill-slate-950" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Direct WhatsApp Tech Support</h4>
                  <p className="text-xs text-emerald-300">Get instant spec sheets & stock checks within 5 minutes</p>
                </div>
              </div>

              <button
                onClick={() => onShowToast('Opening Simsim! WhatsApp Business Support (+971 4 388 7700)...')}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-colors cursor-pointer shrink-0 shadow-md"
              >
                Chat on WhatsApp
              </button>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-5 bg-[#162a4a] rounded-3xl p-6 sm:p-7 border border-slate-700 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-1">Send a Message</h3>
            <p className="text-xs text-slate-400 mb-5">
              Have a question regarding corporate quote or express dispatch?
            </p>

            {isSubmitted ? (
              <div className="p-8 text-center bg-[#0a192f] rounded-2xl border border-[#00d2ff]/30 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white text-base">Inquiry Dispatched</h4>
                <p className="text-xs text-slate-400">
                  Our Dubai customer support team will reply via WhatsApp or Email within 30 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Tariq Al Nuaimi"
                    className="w-full p-2.5 bg-[#0a192f] text-white placeholder-slate-400 text-xs rounded-xl border border-slate-700 focus:border-[#00d2ff] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@domain.ae"
                      className="w-full p-2.5 bg-[#0a192f] text-white placeholder-slate-400 text-xs rounded-xl border border-slate-700 focus:border-[#00d2ff] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">UAE Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+971 5X XXX XXXX"
                      className="w-full p-2.5 bg-[#0a192f] text-white placeholder-slate-400 text-xs rounded-xl border border-slate-700 focus:border-[#00d2ff] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Topic</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full p-2.5 bg-[#0a192f] text-white text-xs rounded-xl border border-slate-700 focus:border-[#00d2ff] focus:outline-none"
                  >
                    <option value="product-inquiry">Product Spec & Dubai Stock Check</option>
                    <option value="express-delivery">2-Hour Express Delivery Question</option>
                    <option value="corporate-procurement">Corporate / Bulk Tech Procurement</option>
                    <option value="warranty-service">Official UAE Warranty Support</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what you are looking for..."
                    className="w-full p-2.5 bg-[#0a192f] text-white placeholder-slate-400 text-xs rounded-xl border border-slate-700 focus:border-[#00d2ff] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  id="submit-contact-form-btn"
                  className="w-full py-3 px-4 bg-[#00d2ff] hover:bg-[#38ddff] text-[#0a192f] font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-[#00d2ff]/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to Dubai Hub</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
