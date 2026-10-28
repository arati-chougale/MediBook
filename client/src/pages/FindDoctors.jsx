import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Stethoscope, SlidersHorizontal, AlertCircle, RefreshCw, X, Info } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { SPECIALTIES, FALLBACK_DOCTORS } from '../data/fallbackData';
import { api } from '../services/api';

export default function FindDoctors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialSpecialty = searchParams.get('specialty') || 'All';

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [sortBy, setSortBy] = useState('rating');
  const [dataSource, setDataSource] = useState('');
  const [dataNotice, setDataNotice] = useState('');

  const fetchDoctors = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getDoctors({
        search: searchTerm,
        specialty: selectedSpecialty,
        sort: sortBy,
      });

      if (res?.success && res.data) {
        setDoctors(res.data);
        setDataSource(res.source || 'api');
        setDataNotice(res.notice || '');
      } else {
        setDoctors(FALLBACK_DOCTORS);
      }
    } catch (err) {
      console.warn('API error fetching doctors, using fallback dataset:', err);
      setError(err.message);
      // Fallback filter
      let filtered = [...FALLBACK_DOCTORS];
      if (selectedSpecialty !== 'All') {
        filtered = filtered.filter((d) => d.specialization.toLowerCase() === selectedSpecialty.toLowerCase());
      }
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase().trim();
        filtered = filtered.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.specialization.toLowerCase().includes(q)
        );
      }
      setDoctors(filtered);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, [selectedSpecialty, sortBy]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchDoctors();
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedSpecialty('All');
    setSortBy('rating');
    setSearchParams({});
  };

  const specialtyList = ['All', ...SPECIALTIES.map((s) => s.name)];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-health-900 via-tealbrand-900 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tealbrand-500/20 text-tealbrand-300 text-xs font-semibold border border-tealbrand-500/30">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Specialist Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Find the Right Doctor for You
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Search our comprehensive directory of certified physicians across leading specialties. Compare qualifications, consultation fees, and schedule an appointment instantly.
          </p>
        </div>
      </div>

      {/* Demo Notice Banner */}
      <div className="p-3.5 bg-blue-50/80 border border-blue-200 rounded-2xl flex items-start sm:items-center gap-3 text-xs text-blue-800">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5 sm:mt-0" />
        <div className="flex-1">
          <strong>Demonstration Data:</strong> All doctor records are clearly labelled sample profiles with representative clinical qualifications and consultation fees for system evaluation.
        </div>
      </div>

      {/* Filter and Search Bar Controls */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-soft space-y-4">
        {/* Top search input row */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by doctor name, medical specialty, or clinic..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-tealbrand-500 focus:ring-2 focus:ring-tealbrand-500/20 text-slate-800"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-semibold text-sm shadow-xs transition flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={handleClearFilters}
              title="Reset search and filters"
              className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium transition"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Specialty Filter Pills & Sort dropdown */}
        <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Scrollable specialty pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-1 shrink-0 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Specialty:
            </span>
            {specialtyList.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all ${
                  selectedSpecialty === spec
                    ? 'bg-tealbrand-600 text-white shadow-xs font-semibold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 shrink-0 w-full lg:w-auto justify-end">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <label htmlFor="sortSelect" className="text-xs text-slate-500 font-medium">Sort by:</label>
            <select
              id="sortSelect"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-hidden focus:border-tealbrand-500"
            >
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="fee-low">Consultation Fee (Low to High)</option>
              <option value="fee-high">Consultation Fee (High to Low)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count and Active Filter Tag */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <div>
          Showing <strong className="text-slate-800">{doctors.length}</strong> available doctor{doctors.length !== 1 ? 's' : ''}
          {selectedSpecialty !== 'All' && (
            <span> in <span className="text-tealbrand-700 font-semibold">{selectedSpecialty}</span></span>
          )}
          {searchTerm && (
            <span> matching "<span className="text-slate-800 font-semibold">{searchTerm}</span>"</span>
          )}
        </div>

        {(selectedSpecialty !== 'All' || searchTerm) && (
          <button
            onClick={handleClearFilters}
            className="text-tealbrand-600 hover:underline font-semibold flex items-center gap-1"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Doctors Grid */}
      {loading ? (
        <LoadingSpinner message="Searching verified specialist profiles..." />
      ) : doctors.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-lg mx-auto shadow-soft space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-tealbrand-50 text-tealbrand-600 flex items-center justify-center mx-auto">
            <Stethoscope className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Specialists Match Your Filter</h3>
          <p className="text-xs text-slate-500">
            We could not find any doctors matching your search criteria. Try removing filters or searching a different medical discipline.
          </p>
          <button
            onClick={handleClearFilters}
            className="px-5 py-2.5 rounded-xl bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-semibold text-xs transition shadow-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <DoctorCard key={doc._id || doc.id} doctor={doc} />
          ))}
        </div>
      )}
    </div>
  );
}

