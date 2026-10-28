import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Calendar,
  ShieldCheck,
  Clock,
  HeartPulse,
  UserCheck,
  Star,
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle2,
  Stethoscope,
  ChevronRight,
  Users,
} from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import SpecialtyCard from '../components/SpecialtyCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { SPECIALTIES, FALLBACK_DOCTORS } from '../data/fallbackData';
import { api } from '../services/api';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [featuredDoctors, setFeaturedDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroImgError, setHeroImgError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const fetchFeatured = async () => {
      try {
        const res = await api.getDoctors({ featured: true });
        if (isMounted) {
          if (res?.data && res.data.length > 0) {
            setFeaturedDoctors(res.data.slice(0, 4));
          } else {
            setFeaturedDoctors(FALLBACK_DOCTORS);
          }
        }
      } catch (err) {
        if (isMounted) {
          setFeaturedDoctors(FALLBACK_DOCTORS);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchFeatured();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/doctors?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/doctors');
    }
  };

  return (
    <div className="space-y-20 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-tealbrand-50/30 to-white pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tealbrand-100/70 text-tealbrand-800 text-xs sm:text-sm font-semibold border border-tealbrand-200 shadow-xs">
                <Sparkles className="w-4 h-4 text-tealbrand-600" />
                <span>Modern Healthcare Scheduling Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                Your Health, <br className="hidden sm:inline" />
                <span className="gradient-text">Our Priority</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Connect with leading medical doctors and board-certified specialists. Book in-person or clinical consultations seamlessly online with zero waiting room hassle.
              </p>

              {/* Quick Doctor Search Box */}
              <form
                onSubmit={handleHeroSearch}
                className="bg-white p-2 sm:p-2.5 rounded-2xl shadow-card border border-slate-200/80 flex flex-col sm:flex-row items-center gap-2 max-w-xl mx-auto lg:mx-0"
              >
                <div className="relative flex-1 w-full flex items-center pl-3">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search doctor name, specialty, or condition..."
                    className="w-full pl-2.5 pr-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-semibold text-sm shadow-sm transition flex items-center justify-center gap-2 shrink-0 active:scale-95"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Doctors</span>
                </button>
              </form>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/book"
                  className="px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-tealbrand-600 to-health-600 hover:from-tealbrand-700 hover:to-health-700 shadow-md shadow-tealbrand-600/20 hover:shadow-lg transition flex items-center gap-2 text-sm sm:text-base hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </Link>
                <Link
                  to="/doctors"
                  className="px-6 py-3.5 rounded-xl font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-xs hover:border-slate-300 transition flex items-center gap-2 text-sm sm:text-base hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Stethoscope className="w-5 h-5 text-tealbrand-600" />
                  Find Doctors
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>50+ Certified Specialists</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Instant Reference Confirmation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Zero Booking Fees</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image & Visual Badges */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                {/* Decorative background blur ring */}
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-tealbrand-200/50 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-sky-200/50 rounded-full blur-3xl pointer-events-none" />

                {/* Main Hero Doctor Image */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-4/5">
                  {!heroImgError ? (
                    <img
                      src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"
                      alt="Doctor Consultation"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-tealbrand-700 to-health-700 text-white p-8 text-center">
                      <HeartPulse className="w-16 h-16 mb-4 text-tealbrand-300 animate-pulse" />
                      <h3 className="text-xl font-bold">MediBook Care Team</h3>
                      <p className="text-xs text-tealbrand-100 mt-2">Connecting patients to compassionate medical care every day.</p>
                    </div>
                  )}
                </div>

                {/* Floating Trust Card: Rating */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500">
                    <Star className="w-5 h-5 fill-amber-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-extrabold text-slate-900 text-sm">4.9 / 5.0</span>
                      <span className="text-[10px] text-slate-400 font-medium">(1,400+ reviews)</span>
                    </div>
                    <span className="text-xs text-slate-500 block">Top Patient Satisfaction</span>
                  </div>
                </div>

                {/* Floating Trust Card: 24/7 Booking */}
                <div className="absolute -top-4 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-tealbrand-50 border border-tealbrand-200 flex items-center justify-center text-tealbrand-600">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">Instant Booking</span>
                    <span className="text-[10px] text-emerald-600 font-semibold">Confirmed in real time</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-health-950 to-slate-900 rounded-3xl p-8 sm:p-10 shadow-xl text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-tealbrand-400 tracking-tight">15,000+</div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">Appointments Booked</p>
            </div>
            <div className="pt-4 md:pt-0 md:pl-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-sky-400 tracking-tight">50+</div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">Certified Doctors</p>
            </div>
            <div className="pt-4 md:pt-0 md:pl-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-tealbrand-400 tracking-tight">20+</div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">Medical Specialties</p>
            </div>
            <div className="pt-4 md:pt-0 md:pl-4">
              <div className="text-3xl sm:text-4xl font-extrabold text-sky-400 tracking-tight">99.4%</div>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR MEDICAL SPECIALTIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600 block mb-1">
              Comprehensive Medical Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Popular Medical Specialties
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Select your required medical discipline to view available specialist schedules.
            </p>
          </div>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-tealbrand-600 hover:text-tealbrand-700 group"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SPECIALTIES.map((spec) => (
            <SpecialtyCard key={spec.name} specialty={spec} />
          ))}
        </div>
      </section>

      {/* FEATURED DOCTORS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600 block mb-1">
              Verified Medical Practitioners
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Doctors
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Consult with distinguished physicians and top-ranked clinical department heads.
            </p>
          </div>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-xs"
          >
            <span>Browse Full Directory</span>
            <ChevronRight className="w-4 h-4 text-tealbrand-600" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner message="Retrieving featured doctors..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((doc) => (
              <DoctorCard key={doc._id || doc.id} doctor={doc} />
            ))}
          </div>
        )}
      </section>

      {/* WHY CHOOSE MEDIBOOK */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600 block mb-1">
              Why Patients Trust Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Choose MediBook?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              We streamline healthcare appointment booking so you can focus on what matters most — your wellness and recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover transition">
              <div className="w-12 h-12 rounded-xl bg-tealbrand-50 border border-tealbrand-200 flex items-center justify-center text-tealbrand-600 mb-4">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Qualified Specialists</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Connect directly with board-certified physicians, leading surgeons, and experienced clinical consultants.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover transition">
              <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Instant Slot Confirmation</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Receive an immediate booking reference number without waiting on hold or calling busy medical receptionists.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Confidential & Private</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Patient records and booking lookups are safeguarded with reference and email authentication.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-4">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 mb-2">Flexible Rescheduling</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Check and manage appointment status at any time with straightforward online cancellation verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600 block mb-1">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How MediBook Works
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Schedule an in-person or specialist consultation in three straightforward steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Step 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center relative shadow-soft">
            <div className="w-12 h-12 rounded-full bg-tealbrand-600 text-white font-extrabold text-lg flex items-center justify-center mx-auto mb-4 shadow-md shadow-tealbrand-600/25">
              1
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Find Your Doctor</h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Browse our directory by specialty, experience, consultation fee, or doctor name to find the ideal match.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center relative shadow-soft">
            <div className="w-12 h-12 rounded-full bg-health-600 text-white font-extrabold text-lg flex items-center justify-center mx-auto mb-4 shadow-md shadow-health-600/25">
              2
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Select Date & Time</h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Pick an available day and convenient appointment time slot that fits your schedule with zero overlap.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center relative shadow-soft">
            <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-extrabold text-lg flex items-center justify-center mx-auto mb-4 shadow-md shadow-indigo-600/25">
              3
            </div>
            <h3 className="font-bold text-base text-slate-900 mb-2">Get Confirmed Reference</h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              Receive your unique booking reference (e.g. MB-892415) to track or manage your appointment online anytime.
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-tealbrand-700 via-tealbrand-600 to-health-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to Schedule Your Doctor Appointment?
              </h2>
              <p className="text-sm sm:text-base text-tealbrand-100 max-w-xl">
                Take the next step in your health journey today. Fast booking, zero fees, and dedicated specialists ready to assist you.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/book"
                className="px-6 py-3.5 rounded-xl font-bold text-slate-900 bg-white hover:bg-tealbrand-50 shadow-md transition text-sm sm:text-base"
              >
                Book Appointment Now
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3.5 rounded-xl font-semibold text-white bg-tealbrand-800/60 hover:bg-tealbrand-800 border border-tealbrand-400/40 transition text-sm sm:text-base"
              >
                Contact Helpdesk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

