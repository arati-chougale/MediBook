import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Calendar,
  Clock,
  User,
  ShieldCheck,
  AlertCircle,
  CheckCircle,
  XCircle,
  Stethoscope,
  MapPin,
  Mail,
  Phone,
  FileText,
  AlertTriangle,
  Info,
} from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { api } from '../services/api';

export default function MyAppointments() {
  const [searchParams] = useSearchParams();
  const urlRef = searchParams.get('ref') || '';
  const urlEmail = searchParams.get('email') || '';

  const [bookingRef, setBookingRef] = useState(urlRef);
  const [patientEmail, setPatientEmail] = useState(urlEmail);
  const [loading, setLoading] = useState(false);
  const [appointment, setAppointment] = useState(null);
  const [error, setError] = useState(null);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelling, setCancelling] = useState(false);
  const [cancelSuccessMsg, setCancelSuccessMsg] = useState('');

  // Auto-lookup if both ref and email exist in URL
  useEffect(() => {
    if (urlRef && urlEmail) {
      handleLookup(urlRef, urlEmail);
    }
  }, [urlRef, urlEmail]);

  const handleLookup = async (refVal = bookingRef, emailVal = patientEmail) => {
    setError(null);
    setCancelSuccessMsg('');
    if (!refVal.trim()) {
      setError('Please enter your 8-character Booking Reference (e.g. MB-892415).');
      return;
    }
    if (!emailVal.trim()) {
      setError('Please enter the patient email used when booking.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.lookupAppointment(refVal.trim(), emailVal.trim());
      if (res?.success && res.data) {
        setAppointment(res.data);
      } else {
        throw new Error(res?.error || 'No appointment found.');
      }
    } catch (err) {
      setAppointment(null);
      setError(
        err.data?.error ||
          err.message ||
          'Failed to retrieve appointment record. Please ensure the booking reference and email match exactly.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleLookup();
  };

  const handleCancelAppointment = async () => {
    if (!appointment) return;
    setCancelling(true);
    setError(null);
    try {
      const res = await api.cancelAppointment(
        appointment.bookingReference,
        appointment.patientEmail,
        cancelReason || 'Cancelled by patient via online portal'
      );

      if (res?.success && res.data) {
        setAppointment(res.data);
        setCancelSuccessMsg('Your appointment has been successfully cancelled.');
        setCancelModalOpen(false);
      } else {
        throw new Error(res?.error || 'Cancellation could not be completed.');
      }
    } catch (err) {
      setError(
        err.data?.error ||
          err.message ||
          'Failed to cancel appointment. Please check your credentials.'
      );
      setCancelModalOpen(false);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tealbrand-100 text-tealbrand-800 text-xs font-semibold border border-tealbrand-200">
          <ShieldCheck className="w-3.5 h-3.5 text-tealbrand-600" />
          <span>Secure Patient Portal</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          My Appointments
        </h1>
        <p className="text-sm text-slate-600">
          To protect patient confidentiality, please provide both your Booking Reference and the matching email address to retrieve or manage your appointment.
        </p>
      </div>

      {/* Lookup Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft p-6 sm:p-8">
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label htmlFor="bookingRefInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Booking Reference *
              </label>
              <input
                id="bookingRefInput"
                type="text"
                value={bookingRef}
                onChange={(e) => setBookingRef(e.target.value.toUpperCase())}
                placeholder="e.g. MB-892415"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-hidden focus:border-tealbrand-500 focus:ring-2 focus:ring-tealbrand-500/20 text-slate-900 uppercase"
              />
            </div>

            <div className="md:col-span-5">
              <label htmlFor="patientEmailLookupInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Patient Email *
              </label>
              <input
                id="patientEmailLookupInput"
                type="email"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                placeholder="e.g. patient@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-tealbrand-500 focus:ring-2 focus:ring-tealbrand-500/20 text-slate-900"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl font-semibold text-white bg-tealbrand-600 hover:bg-tealbrand-700 transition flex items-center justify-center gap-2 text-sm shadow-xs disabled:opacity-60"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Search</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Privacy Note */}
        <p className="mt-4 text-[11px] text-slate-400 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-tealbrand-600" />
          <span>MediBook enforces two-factor record verification to prevent unauthorized public browsing of patient records.</span>
        </p>
      </div>

      {/* Success Notification */}
      {cancelSuccessMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800 text-sm animate-fadeIn">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="font-semibold">{cancelSuccessMsg}</span>
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-800 text-sm animate-fadeIn">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Lookup Failed</p>
            <p className="text-xs sm:text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Loading state */}
      {loading && <LoadingSpinner message="Locating verified appointment record..." />}

      {/* Result Card */}
      {appointment && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-soft overflow-hidden animate-fadeIn">
          {/* Card Top Banner with Status */}
          <div className="bg-slate-50 border-b border-slate-100 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 block mb-0.5">
                Verified Booking Record
              </span>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-mono font-extrabold text-slate-900">
                  {appointment.bookingReference}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 ${
                    appointment.status === 'Confirmed'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : appointment.status === 'Cancelled'
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-blue-100 text-blue-800 border border-blue-300'
                  }`}
                >
                  {appointment.status === 'Confirmed' ? (
                    <CheckCircle className="w-3.5 h-3.5" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5" />
                  )}
                  {appointment.status}
                </span>
              </div>
            </div>

            {/* Cancel Action Button (only if Confirmed) */}
            {appointment.status === 'Confirmed' && (
              <button
                onClick={() => setCancelModalOpen(true)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition"
              >
                Cancel Appointment
              </button>
            )}
          </div>

          {/* Details Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Doctor Details */}
              <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-700 block">
                  Doctor Information
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-tealbrand-100 text-tealbrand-700 flex items-center justify-center font-bold text-base shrink-0">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{appointment.doctorName}</h3>
                    <p className="text-xs text-tealbrand-700 font-semibold">{appointment.doctorSpecialization}</p>
                  </div>
                </div>

                <div className="pt-2 text-xs text-slate-600 space-y-1">
                  <p>
                    Consultation Fee:{' '}
                    <strong className="text-slate-800">${appointment.consultationFee || 100}</strong>
                  </p>
                </div>
              </div>

              {/* Schedule & Patient Details */}
              <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-tealbrand-700 block">
                  Schedule & Patient
                </span>
                <div className="space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-tealbrand-600 shrink-0" />
                    <span>
                      Date: <strong className="text-slate-900">{appointment.appointmentDate}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-tealbrand-600 shrink-0" />
                    <span>
                      Time Slot: <strong className="text-slate-900">{appointment.appointmentTime}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-tealbrand-600 shrink-0" />
                    <span>
                      Patient: <strong className="text-slate-900">{appointment.patientName}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-tealbrand-600 shrink-0" />
                    <span>{appointment.patientEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-tealbrand-600 shrink-0" />
                    <span>{appointment.patientPhone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical Reason */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Reason for Consultation
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {appointment.reason}
              </p>
            </div>

            {/* Cancellation Notice if cancelled */}
            {appointment.status === 'Cancelled' && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
                <p className="font-bold flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  This appointment was cancelled.
                </p>
                {appointment.cancellationReason && (
                  <p>Reason provided: {appointment.cancellationReason}</p>
                )}
                <p className="text-slate-500 pt-1">
                  You may schedule a new consultation anytime via the{' '}
                  <Link to="/book" className="text-tealbrand-600 font-semibold underline">
                    Book Appointment
                  </Link>{' '}
                  page.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cancellation Confirmation Modal */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Cancel Appointment?</h3>
                <p className="text-xs text-slate-500">Ref: {appointment?.bookingReference}</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Are you sure you want to cancel your appointment with <strong>{appointment?.doctorName}</strong> on <strong>{appointment?.appointmentDate}</strong> at <strong>{appointment?.appointmentTime}</strong>?
            </p>

            <div>
              <label htmlFor="cancelReasonInput" className="block text-xs font-semibold text-slate-700 mb-1">
                Reason for cancellation (optional):
              </label>
              <input
                id="cancelReasonInput"
                type="text"
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="e.g. Schedule conflict, feeling better..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-rose-500"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setCancelModalOpen(false)}
                disabled={cancelling}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={handleCancelAppointment}
                disabled={cancelling}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition shadow-xs flex items-center gap-1.5 disabled:opacity-60"
              >
                {cancelling ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

