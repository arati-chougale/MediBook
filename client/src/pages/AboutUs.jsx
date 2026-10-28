import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Target,
  Compass,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Stethoscope,
  HeartHandshake,
} from 'lucide-react';

export default function AboutUs() {
  const leadershipTeam = [
    {
      name: 'Dr. Arthur Campbell',
      role: 'Chief Medical Officer & Co-Founder',
      qualifications: 'MD, FACS, Harvard Medical School',
      bio: 'Over 20 years in surgical management and clinical quality governance, driving MediBook\'s medical standard protocols.',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    },
    {
      name: 'Elena Rostova, MD',
      role: 'Director of Pediatric & Preventive Health',
      qualifications: 'MD, FAAP, Stanford University',
      bio: 'Passionate advocate for pediatric healthcare access, digital health equity, and early developmental screening.',
      image: 'https://images.unsplash.com/photo-1594824813590-79a83ebaa30f?auto=format&fit=crop&q=80&w=600',
    },
    {
      name: 'David Vance',
      role: 'Head of Clinical Technology & Security',
      qualifications: 'MSc Computer Science, MIT',
      bio: 'Leading our HIPAA-compliant scheduling infrastructure, system resiliency, and secure patient verification frameworks.',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600',
    },
  ];

  const healthcareBenefits = [
    {
      title: 'Effortless Doctor Discovery',
      description: 'Search hundreds of certified medical specialists filtered by clinical specialty, patient reviews, and consultation rates.',
      icon: Stethoscope,
      color: 'bg-tealbrand-50 text-tealbrand-600 border-tealbrand-200',
    },
    {
      title: 'Zero Waiting Room Frustration',
      description: 'Confirmed time slots guarantee priority consultation, eliminating tedious receptionist telephone queues.',
      icon: Clock,
      color: 'bg-sky-50 text-sky-600 border-sky-200',
    },
    {
      title: 'Secure Patient Confidentiality',
      description: 'Patient booking references and health concern notes are protected through authenticated record retrieval.',
      icon: ShieldCheck,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    },
    {
      title: 'Transparent Pricing & Fees',
      description: 'Review exact consultation fees upfront with zero hidden charges or surprise administrative surcharges.',
      icon: Award,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
    {
      title: 'Streamlined Rescheduling',
      description: 'Manage or cancel upcoming consultations conveniently from your mobile or desktop browser anytime.',
      icon: HeartHandshake,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
    {
      title: '24/7 Booking Availability',
      description: 'Book urgent or routine medical appointments around the clock without waiting for clinic opening hours.',
      icon: Sparkles,
      color: 'bg-rose-50 text-rose-600 border-rose-200',
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-tealbrand-50/70 via-sky-50/40 to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tealbrand-100/80 text-tealbrand-800 text-xs sm:text-sm font-semibold border border-tealbrand-200">
            <HeartPulse className="w-4 h-4 text-tealbrand-600" />
            <span>Pioneering Healthcare Accessibility</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-3xl mx-auto leading-tight">
            Bridging the Gap Between <span className="gradient-text">Patients & Specialists</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            MediBook was created with a straightforward mission: eliminate the complexity, wait times, and uncertainty of scheduling doctor appointments.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-soft relative overflow-hidden group hover:border-tealbrand-300 transition">
            <div className="w-14 h-14 rounded-2xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center mb-6 border border-tealbrand-200">
              <Target className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600 block mb-1">
              Our Core Purpose
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Our Mission</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              To empower patients with immediate, frictionless access to top-tier healthcare professionals. We believe everyone deserves prompt, dignified medical care without navigational friction or administrative roadblocks.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-soft relative overflow-hidden group hover:border-sky-300 transition">
            <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-6 border border-sky-200">
              <Compass className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 block mb-1">
              Our Future Direction
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Our Vision</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              To become the global standard for modern healthcare scheduling — where matching patient needs with specialist expertise happens within seconds through compassionate, secure, and intelligent technology.
            </p>
          </div>
        </div>
      </section>

      {/* Healthcare Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600 block mb-1">
            Platform Advantages
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            How MediBook Benefits Patients
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Every feature on our platform is thoughtfully engineered to deliver a seamless, comforting patient experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {healthcareBenefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft hover:shadow-hover transition space-y-3"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-xs ${b.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-slate-900">{b.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Medical Advisory Leadership */}
      <section className="bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-600 block mb-1">
              Medical Governance
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Clinical Advisory Board
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Our clinical board ensures high standards of medical consultation etiquette, ethics, and care pathways.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipTeam.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden bg-slate-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-tealbrand-600 block">
                      {member.role}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                    <p className="text-xs text-slate-500 font-medium">{member.qualifications}</p>
                    <p className="text-xs text-slate-600 leading-relaxed pt-2">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Experience Modern Doctor Booking Today
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Schedule an appointment with leading specialists in Cardiology, Pediatrics, Neurology, and more in less than two minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/book"
              className="px-6 py-3 rounded-xl font-bold text-white bg-tealbrand-600 hover:bg-tealbrand-700 shadow-md transition text-sm"
            >
              Book an Appointment
            </Link>
            <Link
              to="/doctors"
              className="px-6 py-3 rounded-xl font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition text-sm"
            >
              Explore Specialists
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

