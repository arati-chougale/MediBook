import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Mail, Phone, MapPin, Clock, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-tealbrand-500 to-health-500 flex items-center justify-center text-white shadow-md shadow-tealbrand-500/20">
                <HeartPulse className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Medi<span className="text-tealbrand-400">Book</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              MediBook is a modern online doctor appointment booking platform designed to simplify access to experienced medical specialists, reduce wait times, and empower patient health journeys.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-tealbrand-400" />
                SSL 256-Bit Secure
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 text-slate-300">
                <HeartHandshake className="w-4 h-4 text-sky-400" />
                Patient Centric Care
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-tealbrand-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-slate-600" /> Home
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-tealbrand-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-slate-600" /> Find Doctors
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-tealbrand-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-slate-600" /> Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/my-appointments" className="hover:text-tealbrand-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-slate-600" /> My Appointments
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-tealbrand-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-slate-600" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-tealbrand-400 transition flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-slate-600" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Medical Specialties */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Specialties</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'General Medicine'].map((spec) => (
                <li key={spec}>
                  <Link
                    to={`/doctors?specialty=${encodeURIComponent(spec)}`}
                    className="hover:text-tealbrand-400 transition flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600" /> {spec}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Details</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-tealbrand-400 shrink-0 mt-0.5" />
                <span>450 Lexington Ave, Suite 1200, New York, NY 10017</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-tealbrand-400 shrink-0" />
                <span>+1 (800) 633-4266 (MEDIBOOK)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-tealbrand-400 shrink-0" />
                <span>support@medibook-system.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-tealbrand-400 shrink-0 mt-0.5" />
                <span>
                  Mon – Fri: 8:00 AM – 8:00 PM<br />
                  Sat: 9:00 AM – 5:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MediBook Online Appointment System. All rights reserved.</p>
          <p className="text-center md:text-right max-w-xl text-slate-500 leading-normal">
            <strong>Demonstration Notice:</strong> MediBook is built for demonstration purposes. Doctors and hospital records are fictional sample profiles. No real financial payments or medical services are processed.
          </p>
        </div>
      </div>
    </footer>
  );
}

