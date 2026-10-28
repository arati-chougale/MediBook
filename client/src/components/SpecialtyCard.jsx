import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Brain,
  Baby,
  Activity,
  Sparkles,
  Stethoscope,
  Eye,
  Smile,
  ArrowRight,
} from 'lucide-react';

const iconMap = {
  HeartPulse,
  Brain,
  Baby,
  Activity,
  Sparkles,
  Stethoscope,
  Eye,
  Smile,
};

export default function SpecialtyCard({ specialty }) {
  const { name, iconName, description, doctorCount, color, bgLight } = specialty;
  const IconComponent = iconMap[iconName] || Stethoscope;

  return (
    <Link
      to={`/doctors?specialty=${encodeURIComponent(name)}`}
      className="group bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-hover hover:border-tealbrand-300 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-xs group-hover:scale-110 transition-transform duration-300 ${bgLight}`}
          >
            <IconComponent className="w-6 h-6 stroke-[2]" />
          </div>

          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-tealbrand-50 group-hover:text-tealbrand-700 transition">
            {doctorCount}+ Doctors
          </span>
        </div>

        <h3 className="font-bold text-base text-slate-900 group-hover:text-tealbrand-700 transition mb-1">
          {name}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-tealbrand-600 group-hover:text-tealbrand-700">
        <span>Find Specialists</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}

