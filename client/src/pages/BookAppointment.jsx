import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  FileText,
  Stethoscope,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  ArrowRight,
  ShieldAlert,
  Info,
} from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { FALLBACK_DOCTORS } from '../data/fallbackData';
import { api } from '../services/api';

export default function BookAppointment() {
  const [searchParams] = useSearchParams();
  const preselectedDoctorId = searchParams.get('doctorId') || '';

  const navigate = useNavigate();

  // State
  const [doctorsList, setDoctorsList] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    doctorId: preselectedDoctorId,
    appointmentDate: '',
    appointmentTime: '10:30 AM',
    reason: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Calculate today's minimum date string in YYYY-MM-DD
  const todayStr = new Date().toISOString().split('T')[0];

  const timeSlots = [
    '09:00 AM',
    '10:00 AM',
    '10:30 AM',
    '11:30 AM',
    '01:30 PM',
    '02:30 PM',
    '03:30 PM',
    '04:30 PM',
  ];

  // Fetch doctors for selector
  useEffect(() => {
    let isMounted = true;
    const fetchDoctors = async () => {
      try {
        const res = await api.getDoctors();
        if (isMounted) {
          if (res?.data && res.data.length > 0) {
            setDoctorsList(res.data);
            // Default to first doctor or preselected
            if (!formData.doctorId && res.data[0]) {
              setFormData((prev) => ({ ...prev, doctorId: res.data[0]._id || res.data[0].id }));
            }
          } else {
            setDoctorsList(FALLBACK_DOCTORS);
            if (!formData.doctorId) {
              setFormData((prev) => ({ ...prev, doctorId: FALLBACK_DOCTORS[0]._id }));
            }
          }
        }
      } catch (err) {
        if (isMounted) {
          setDoctorsList(FALLBACK_DOCTORS);
          if (!formData.doctorId) {
            setFormData((prev) => ({ ...prev, doctorId: FALLBACK_DOCTORS[0]._id }));
          }
        }
      } finally {
        if (isMounted) setLoadingDoctors(false);
      }
    };

    fetchDoctors();
    return () => {
      isMounted = false;
    };
  }, []);

  // Update selected doctor if URL query changes
  useEffect(() => {
    if (preselectedDoctorId) {
      setFormData((prev) => ({ ...prev, doctorId: preselectedDoctorId }));
    }
  }, [preselectedDoctorId]);

  // Selected doctor object
  const selectedDoctor = doctorsList.find(
    (d) => (d._id || d.id) === formData.doctorId
  );

  // Field validation
  const validate = () => {
    const errs = {};
    if (!formData.patientName.trim()) {
      errs.patientName = 'Please enter your full name.';
    } else if (formData.patientName.trim().length < 3) {
      errs.patientName = 'Name must be at least 3 characters.';
    }

    if (!formData.patientEmail.trim()) {
      errs.patientEmail = 'Email address is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.patientEmail.trim())) {
      errs.patientEmail = 'Please provide a valid email address.';
    }

    if (!formData.patientPhone.trim()) {
      errs.patientPhone = 'Phone number is required.';
    } else if (!/^[0-9+\s()-]{7,20}$/.test(formData.patientPhone.trim())) {
      errs.patientPhone = 'Please enter a valid phone number (at least 7 digits).';
    }

    if (!formData.doctorId) {
      errs.doctorId = 'Please select a specialist doctor.';
    }

    if (!formData.appointmentDate) {
      errs.appointmentDate = 'Please choose an appointment date.';
    } else if (formData.appointmentDate < todayStr) {
      errs.appointmentDate = 'Appointments cannot be booked for past dates.';
    }

    if (!formData.appointmentTime) {
      errs.appointmentTime = 'Please select a preferred time slot.';
    }

    if (!formData.reason.trim()) {
      errs.reason = 'Please briefly state the reason for your medical visit.';
    } else if (formData.reason.trim().length < 5) {
      errs.reason = 'Reason should be at least 5 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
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
      const response = await api.bookAppointment(formData);

      if (response?.success && response?.data) {
        // Confirmed saved by backend!
        setConfirmedBooking(response.data);
      } else {
        throw new Error(response?.error || 'Unable to confirm appointment booking.');
      }
    } catch (err) {
      console.error('Booking submission error:', err);
      setServerError(
        err.data?.error ||
          err.message ||
          'Failed to book appointment. Please verify your connection or choose another slot.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyReferenceCode = () => {
    if (confirmedBooking?.bookingReference) {
      navigator.clipboard.writeText(confirmedBooking.bookingReference);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 3000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tealbrand-100 text-tealbrand-800 text-xs font-semibold border border-tealbrand-200">
          <Calendar className="w-3.5 h-3.5 text-tealbrand-600" />
          <span>Validated Appointment Scheduling</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Book Your Consultation
        </h1>
        <p className="text-sm text-slate-600">
          Fill in your details below to schedule an appointment with our specialist doctors. Real-time availability verification ensures no conflicting double bookings.
        </p>
      </div>

      {/* Confirmation Success Modal / Screen */}
      {confirmedBooking ? (
        <div className="bg-white rounded-3xl border border-emerald-200 shadow-xl p-8 sm:p-10 text-center max-w-2xl mx-auto space-y-6 animate-fadeIn">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-xs uppercase font-bold tracking-wider text-emerald-600">
              Appointment Successfully Confirmed!
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Your Booking is Saved
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              A record has been saved in the MediBook database. Save your reference code to view or manage your booking anytime.
            </p>
          </div>

          {/* Reference Pill */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-left">
              <span className="text-[11px] font-semibold uppercase text-slate-400 block">Booking Reference</span>
              <span className="text-2xl font-mono font-extrabold text-tealbrand-700 tracking-wider">
                {confirmedBooking.bookingReference}
              </span>
            </div>
            <button
              onClick={copyReferenceCode}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition shadow-xs"
            >
              {copiedRef ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-500" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          {/* Details Summary Table */}
          <div className="bg-slate-50/60 rounded-2xl border border-slate-100 p-4 text-xs text-left space-y-2 text-slate-700 divide-y divide-slate-100">
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Doctor</span>
              <span className="font-bold text-slate-800">{confirmedBooking.doctorName}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Specialization</span>
              <span className="font-medium text-tealbrand-700">{confirmedBooking.doctorSpecialization}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Appointment Date</span>
              <span className="font-semibold text-slate-800">{confirmedBooking.appointmentDate}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Time Slot</span>
              <span className="font-semibold text-slate-800">{confirmedBooking.appointmentTime}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Patient</span>
              <span className="font-medium text-slate-800">{confirmedBooking.patientName}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Confirmation Email</span>
              <span className="font-medium text-slate-800">{confirmedBooking.patientEmail}</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to={`/my-appointments?ref=${confirmedBooking.bookingReference}&email=${encodeURIComponent(
                confirmedBooking.patientEmail
              )}`}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-semibold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <span>View in My Appointments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => {
                setConfirmedBooking(null);
                setFormData({
                  patientName: '',
                  patientEmail: '',
                  patientPhone: '',
                  doctorId: doctorsList[0]?._id || '',
                  appointmentDate: '',
                  appointmentTime: '10:30 AM',
                  reason: '',
                });
              }}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition"
            >
              Book Another Visit
            </button>
          </div>
        </div>
      ) : (
        /* Booking Form Card */
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft p-6 sm:p-10">
          {serverError && (
            <div className="mb-8 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-800 text-xs sm:text-sm">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1 space-y-1">
                <p className="font-bold">Booking Error</p>
                <p className="leading-relaxed">{serverError}</p>
                {serverError.includes('MongoDB') && (
                  <p className="text-xs text-rose-700 pt-1">
                    👉 Configure your MongoDB Atlas connection in <code className="bg-white px-1.5 py-0.5 rounded border border-rose-300">server/.env</code> to enable database persistence.
                  </p>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Doctor Selection & Doctor Card Preview */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-tealbrand-700 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-tealbrand-100 text-tealbrand-700 flex items-center justify-center text-xs">1</span>
                Select Specialist Doctor
              </h2>

              {loadingDoctors ? (
                <LoadingSpinner message="Loading doctors..." />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-7">
                    <label htmlFor="doctorSelect" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Doctor *
                    </label>
                    <select
                      id="doctorSelect"
                      name="doctorId"
                      value={formData.doctorId}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                        errors.doctorId ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                      }`}
                    >
                      <option value="">-- Choose a Doctor --</option>
                      {doctorsList.map((doc) => (
                        <option key={doc._id || doc.id} value={doc._id || doc.id}>
                          {doc.name} — {doc.specialization} (${doc.consultationFee})
                        </option>
                      ))}
                    </select>
                    {errors.doctorId && (
                      <p className="mt-1 text-xs text-rose-600">{errors.doctorId}</p>
                    )}
                  </div>

                  {/* Doctor Summary Preview Box */}
                  {selectedDoctor && (
                    <div className="md:col-span-5 bg-tealbrand-50/50 border border-tealbrand-200/80 rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-200 shrink-0 border border-white shadow-xs">
                        <img
                          src={selectedDoctor.image}
                          alt={selectedDoctor.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-tealbrand-700 bg-tealbrand-100/80 px-2 py-0.5 rounded-md mb-0.5">
                          {selectedDoctor.specialization}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                          {selectedDoctor.name}
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          Fee: <strong className="text-slate-800">${selectedDoctor.consultationFee}</strong> • {selectedDoctor.experience}+ yrs exp
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Step 2: Date & Time Selection */}
            <div className="space-y-4 pt-6 border-t border-slate-100">
              <h2 className="text-sm font-bold uppercase tracking-wider text-tealbrand-700 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-tealbrand-100 text-tealbrand-700 flex items-center justify-center text-xs">2</span>
                Choose Date & Time Slot
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="appointmentDateInput" className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
                    <span>Appointment Date *</span>
                    <span className="text-[10px] text-slate-400 font-normal">No past dates permitted</span>
                  </label>
                  <div className="relative">
                    <input
                      id="appointmentDateInput"
                      type="date"
                      name="appointmentDate"
                      min={todayStr}
                      value={formData.appointmentDate}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                        errors.appointmentDate ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                      }`}
                    />
                  </div>
                  {errors.appointmentDate && (
                    <p className="mt-1 text-xs text-rose-600">{errors.appointmentDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Select Time Slot *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, appointmentTime: slot }));
                          if (errors.appointmentTime) {
                            setErrors((prev) => ({ ...prev, appointmentTime: null }));
                          }
                        }}
                        className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition border ${
                          formData.appointmentTime === slot
                            ? 'bg-tealbrand-600 text-white border-tealbrand-600 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.appointmentTime && (
                    <p className="mt-1 text-xs text-rose-600">{errors.appointmentTime}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Step 3: Patient Information */}
            <div className="space-y-4 pt-6 border-t border-slate-100">
              <h2 className="text-sm font-bold uppercase tracking-wider text-tealbrand-700 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-tealbrand-100 text-tealbrand-700 flex items-center justify-center text-xs">3</span>
                Patient Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="patientNameInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Patient Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="patientNameInput"
                      type="text"
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                        errors.patientName ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                      }`}
                    />
                  </div>
                  {errors.patientName && (
                    <p className="mt-1 text-xs text-rose-600">{errors.patientName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="patientEmailInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="patientEmailInput"
                      type="email"
                      name="patientEmail"
                      value={formData.patientEmail}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                        errors.patientEmail ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                      }`}
                    />
                  </div>
                  {errors.patientEmail && (
                    <p className="mt-1 text-xs text-rose-600">{errors.patientEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="patientPhoneInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="patientPhoneInput"
                      type="tel"
                      name="patientPhone"
                      value={formData.patientPhone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                        errors.patientPhone ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                      }`}
                    />
                  </div>
                  {errors.patientPhone && (
                    <p className="mt-1 text-xs text-rose-600">{errors.patientPhone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="reasonTextarea" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Reason for Medical Visit *
                </label>
                <div className="relative">
                  <textarea
                    id="reasonTextarea"
                    name="reason"
                    rows="3"
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Describe your symptoms, concerns, or the purpose of consultation (e.g. chronic knee discomfort, annual health review, cardiovascular checkup)..."
                    className={`w-full p-3.5 rounded-xl border text-sm text-slate-800 bg-slate-50/70 focus:outline-hidden focus:ring-2 focus:ring-tealbrand-500/20 ${
                      errors.reason ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 focus:border-tealbrand-500'
                    }`}
                  />
                </div>
                {errors.reason && (
                  <p className="mt-1 text-xs text-rose-600">{errors.reason}</p>
                )}
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-tealbrand-600 shrink-0" />
                <span>Submitted appointments are securely processed and verified by the Express backend.</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-tealbrand-600 to-health-600 hover:from-tealbrand-700 hover:to-health-700 shadow-md shadow-tealbrand-600/25 transition flex items-center justify-center gap-2 text-sm disabled:opacity-60 active:scale-95"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying & Saving...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    <span>Confirm & Book Appointment</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

