import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { HeartPulse, Calendar, Menu, X, PhoneCall, Stethoscope, Search, UserCheck } from 'lucide-react';
import DatabaseStatusBadge from './DatabaseStatusBadge';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find Doctors', path: '/doctors' },
    { name: 'Book Appointment', path: '/book' },
    { name: 'My Appointments', path: '/my-appointments' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      {/* Top emergency & helper banner */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-tealbrand-400">
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="text-white font-medium">Helpline:</span> 1-800-MEDIBOOK
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-slate-400">
              Available 24/7 for Online Doctor Appointments
            </span>
          </div>

          <div className="flex items-center gap-3">
            <DatabaseStatusBadge />
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-tealbrand-600 to-health-500 flex items-center justify-center text-white shadow-md shadow-tealbrand-500/20 group-hover:scale-105 transition-transform duration-200">
            <HeartPulse className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-tealbrand-700 transition">
              Medi<span className="text-tealbrand-600">Book</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase -mt-1">
              Healthcare Appointments
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'text-tealbrand-700 bg-tealbrand-50 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-tealbrand-600 hover:bg-slate-50'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/doctors"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-tealbrand-700 hover:bg-tealbrand-50/60 border border-slate-200 transition"
          >
            <Search className="w-4 h-4 text-tealbrand-600" />
            Find Doctors
          </Link>
          <Link
            to="/book"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-tealbrand-600 to-health-600 hover:from-tealbrand-700 hover:to-health-700 shadow-md shadow-tealbrand-600/25 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <Calendar className="w-4 h-4" />
            Book Appointment
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 animate-fadeIn">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-base font-medium transition ${
                    isActive
                      ? 'text-tealbrand-700 bg-tealbrand-50 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-slate-700 border border-slate-200"
            >
              <Search className="w-4 h-4 text-tealbrand-600" />
              Find Doctors
            </Link>
            <Link
              to="/book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-tealbrand-600 hover:bg-tealbrand-700 shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

