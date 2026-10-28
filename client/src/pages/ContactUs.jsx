import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from 'lucide-react';
import { api } from '../services/api';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [submittedData, setSubmittedData] = useState(null);

  // Accordion state for FAQs
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      q: 'How do I cancel or reschedule my medical appointment?',
      a: 'Navigate to "My Appointments" in the top navigation bar. Enter your unique Booking Reference (e.g. MB-892415) and your registered email address. Once verified, you can cancel your appointment with a single click.',
    },
    {
      q: 'Do I need to pay online when booking an appointment?',
      a: 'No. MediBook is an online scheduling system. Consultation fees are collected directly at the clinic reception desk upon arrival for your medical consultation.',
    },
    {
      q: 'How far in advance can I book an appointment?',
      a: 'You can book appointments up to 90 days in advance depending on the individual specialist\'s clinical availability schedule.',
    },
    {
      q: 'What should I bring to my appointment?',
      a: 'Please bring a valid photo identification card, your MediBook Booking Reference code, relevant previous medical test reports, and an active list of current medications.',
    },
  ];

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please specify the inquiry subject.';
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message or question.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
    setServerError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await api.sendContactMessage(formData);
      if (res?.success) {
        setSubmittedData(res.data || { name: formData.name, subject: formData.subject });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(res?.error || 'Failed to submit contact message.');
      }
    } catch (err) {
      console.error('Contact submit error:', err);
      setServerError(
        err.data?.error ||
          err.message ||
          'Failed to send your message. Please verify your connection or try again shortly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tealbrand-100 text-tealbrand-800 text-xs font-semibold border border-tealbrand-200">
          <MessageSquare className="w-3.5 h-3.5 text-tealbrand-600" />
          <span>Patient Support & Inquiries</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Contact MediBook Support
        </h1>
        <p className="text-sm text-slate-600">
          Have questions regarding doctor schedules, appointment cancellations, or platform access? Our support team is here to assist you 24/7.
        </p>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Phone */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft space-y-2">
          <div className="w-10 h-10 rounded-xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center border border-tealbrand-200">
            <Phone className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Phone Helpline</h3>
          <p className="text-xs text-slate-500">Toll-free 24/7 booking line</p>
          <p className="text-sm font-bold text-tealbrand-700 pt-1">+1 (800) 633-4266</p>
        </div>

        {/* Email */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft space-y-2">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-200">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Email Inquiries</h3>
          <p className="text-xs text-slate-500">Response within 2-4 hours</p>
          <p className="text-sm font-bold text-sky-700 pt-1">support@medibook.health</p>
        </div>

        {/* Address */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft space-y-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-200">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Central Headquarters</h3>
          <p className="text-xs text-slate-500">Clinical Affiliation Hub</p>
          <p className="text-xs font-semibold text-slate-700 pt-1">450 Lexington Ave, Suite 1200, New York, NY</p>
        </div>

        {/* Hours */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Operating Hours</h3>
          <p className="text-xs text-slate-500">Helpdesk & Booking Support</p>
          <p className="text-xs font-semibold text-slate-700 pt-1">Mon – Sun: 24 Hours Open</p>
        </div>
      </div>

      {/* Main Section: Contact Form + FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-10 space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Send Us a Message</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Submissions are validated and stored in our MongoDB contact management database.
            </p>
          </div>

          {/* Success Banner */}
          {submittedData && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-800 text-xs sm:text-sm animate-fadeIn">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">Message Saved to Database!</p>
                <p>
                  Thank you, <strong>{submittedData.name}</strong>. Your message regarding "
                  {submittedData.subject}" has been recorded. Our team will contact you shortly.
                </p>
              </div>
            </div>
          )}

          {/* Error Banner */}
          {serverError && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-800 text-xs sm:text-sm animate-fadeIn">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">Submission Failed</p>
                <p>{serverError}</p>
                {serverError.includes('MongoDB') && (
                  <p className="text-xs text-rose-700 pt-1">
                    👉 Ensure your MongoDB cluster connection is configured in <code className="bg-white px-1 py-0.5 rounded border border-rose-300">server/.env</code>.
                  </p>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contactNameInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  id="contactNameInput"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Jane Smith"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                    errors.name ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contactEmailInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contactEmailInput"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                    errors.email ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                  }`}
                />
                {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contactSubjectInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Subject *
              </label>
              <input
                id="contactSubjectInput"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Question about appointment reschedule, doctor availability..."
                className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                  errors.subject ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                }`}
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contactMessageTextarea" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Message Content *
              </label>
              <textarea
                id="contactMessageTextarea"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your detailed inquiry here..."
                className={`w-full p-3.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                  errors.message ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                }`}
              />
              {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-white bg-tealbrand-600 hover:bg-tealbrand-700 shadow-md shadow-tealbrand-600/20 transition flex items-center justify-center gap-2 text-sm disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting to Database...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* FAQ Accordion Side */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-tealbrand-700 font-bold text-base">
              <HelpCircle className="w-5 h-5 text-tealbrand-600" />
              <h3>Frequently Asked Questions</h3>
            </div>
            <p className="text-xs text-slate-500">
              Quick answers to common questions about doctor bookings and platform navigation.
            </p>

            <div className="space-y-3 pt-2">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.q}
                    className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50 transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full p-4 text-left font-semibold text-xs sm:text-sm text-slate-800 flex items-center justify-between gap-3 hover:text-tealbrand-700 transition"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-tealbrand-600 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100/80 bg-white">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Help Card */}
          <div className="bg-gradient-to-tr from-slate-900 to-health-950 rounded-3xl p-6 text-white shadow-md space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-tealbrand-400 block">
              Urgent Medical Help
            </span>
            <h4 className="font-bold text-base text-white">Need Immediate Emergency Attention?</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              If you or a family member are experiencing a life-threatening medical emergency (such as acute chest pain or severe trauma), please call your local emergency service (e.g., 911) or visit the nearest hospital emergency room immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

