import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Calendar, MapPin, Award, Stethoscope, ChevronRight, User } from 'lucide-react';

export default function DoctorCard({ doctor }) {
  const [imgError, setImgError] = useState(false);

  const {
    _id,
    id,
    name,
    specialization,
    qualifications,
    experience,
    consultationFee,
    rating = 4.8,
    reviewsCount = 45,
    hospital,
    location,
    availableDays = ['Mon', 'Wed', 'Fri'],
    image,
  } = doctor;

  const docId = _id || id;

  // Initials fallback
  const initials = name
    ? name
        .replace(/^(Dr\.|Doctor)\s*/i, '')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
    : 'DR';

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover hover:border-tealbrand-200 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <div>
        {/* Top Header Card */}
        <div className="p-5 flex items-start gap-4">
          {/* Doctor Image or Fallback */}
          <div className="relative shrink-0">
            {!imgError && image ? (
              <img
                src={image}
                alt={name}
                onError={() => setImgError(true)}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border-2 border-slate-100 shadow-xs group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-tealbrand-600 to-health-500 text-white flex flex-col items-center justify-center font-bold text-lg border-2 border-slate-100 shadow-xs">
                <User className="w-6 h-6 mb-1 opacity-80" />
                <span>{initials}</span>
              </div>
            )}
            <span className="absolute -bottom-2 -right-1 bg-emerald-500 border-2 border-white w-4 h-4 rounded-full" title="Active Specialist" />
          </div>

          {/* Core Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-tealbrand-50 text-tealbrand-700 border border-tealbrand-100 truncate">
                {specialization}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 shrink-0">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>{rating.toFixed(1)}</span>
                <span className="text-[10px] text-slate-400 font-normal">({reviewsCount})</span>
              </div>
            </div>

            <h3 className="mt-1.5 text-base sm:text-lg font-bold text-slate-900 group-hover:text-tealbrand-700 transition truncate">
              {name}
            </h3>

            <p className="text-xs text-slate-500 truncate" title={qualifications}>
              {qualifications}
            </p>

            <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-tealbrand-600" />
                <span>{experience}+ years exp</span>
              </span>
            </div>
          </div>
        </div>

        {/* Location & Schedule Details */}
        <div className="px-5 pb-4 space-y-2 border-b border-slate-100 text-xs text-slate-600">
          {hospital && (
            <div className="flex items-center gap-2 truncate text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{hospital} {location ? `• ${location}` : ''}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-slate-600">
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">
              Available: <strong className="text-slate-700">{Array.isArray(availableDays) ? availableDays.join(', ') : availableDays}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer: Fee & Booking Button */}
      <div className="p-4 bg-slate-50/70 flex items-center justify-between gap-3">
        <div>
          <span className="text-[11px] uppercase font-semibold text-slate-400 block -mb-0.5">Consultation</span>
          <span className="text-lg font-extrabold text-slate-900">
            ${consultationFee}
            <span className="text-xs font-normal text-slate-500 ml-1">/ visit</span>
          </span>
        </div>

        <Link
          to={`/book?doctorId=${docId}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-tealbrand-600 hover:bg-tealbrand-700 shadow-sm shadow-tealbrand-600/20 hover:shadow-md transition-all active:scale-95"
        >
          <span>Book Now</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

