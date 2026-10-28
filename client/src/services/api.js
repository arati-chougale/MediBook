const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Universal fetch wrapper with error parsing
 */
const request = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      const errorMsg = data?.error || data?.message || `HTTP error ${response.status}`;
      const error = new Error(errorMsg);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
      const networkError = new Error('Cannot connect to MediBook backend server. Ensure the backend server is running on port 5000.');
      networkError.status = 0;
      throw networkError;
    }
    throw err;
  }
};

export const api = {
  // Health & Database Status
  getHealth: () => request('/api/health'),

  // Doctors
  getDoctors: (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.specialty && params.specialty !== 'All') query.append('specialty', params.specialty);
    if (params.featured) query.append('featured', 'true');
    if (params.sort) query.append('sort', params.sort);
    const qs = query.toString();
    return request(`/api/doctors${qs ? `?${qs}` : ''}`);
  },

  getDoctorById: (id) => request(`/api/doctors/${id}`),

  // Appointments
  bookAppointment: (payload) =>
    request('/api/appointments', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  lookupAppointment: (bookingReference, patientEmail) =>
    request('/api/appointments/lookup', {
      method: 'POST',
      body: JSON.stringify({ bookingReference, patientEmail }),
    }),

  cancelAppointment: (bookingReference, patientEmail, cancellationReason) =>
    request('/api/appointments/cancel', {
      method: 'POST',
      body: JSON.stringify({ bookingReference, patientEmail, cancellationReason }),
    }),

  // Contact
  sendContactMessage: (payload) =>
    request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

export default api;

