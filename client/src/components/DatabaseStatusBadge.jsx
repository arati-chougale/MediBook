import React, { useState, useEffect } from 'react';
import { Database, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { api } from '../services/api';

export default function DatabaseStatusBadge() {
  const [dbState, setDbState] = useState({
    checked: false,
    connected: false,
    message: '',
    host: null,
  });
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const checkDb = async () => {
      try {
        const res = await api.getHealth();
        if (isMounted) {
          setDbState({
            checked: true,
            connected: res.database?.connected || false,
            message: res.database?.message || '',
            host: res.database?.host || null,
          });
        }
      } catch (err) {
        if (isMounted) {
          setDbState({
            checked: true,
            connected: false,
            message: 'Backend server unreachable or MongoDB disconnected.',
            host: null,
          });
        }
      }
    };

    checkDb();
    const interval = setInterval(checkDb, 15000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  if (!dbState.checked) return null;

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        title="Click to view database connection status"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
          dbState.connected
            ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
            : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            dbState.connected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
          }`}
        />
        <Database className="w-3.5 h-3.5" />
        <span>{dbState.connected ? 'MongoDB Connected' : 'MongoDB Offline (Demo Mode)'}</span>
      </button>

      {/* Info Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  dbState.connected ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                }`}
              >
                {dbState.connected ? <CheckCircle className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Database Status</h3>
                <p className="text-xs text-slate-500">Mongoose / MongoDB Connection</p>
              </div>
            </div>

            <div
              className={`p-3.5 rounded-xl border mb-4 text-sm ${
                dbState.connected
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}
            >
              <p className="font-medium">
                {dbState.connected ? '✅ MongoDB is connected and active.' : '⚠️ MongoDB is currently disconnected.'}
              </p>
              <p className="text-xs mt-1 text-slate-600">
                {dbState.connected
                  ? `Connected to database host: ${dbState.host || 'active cluster'}`
                  : 'The system is running with rich sample data. Bookings will require an active MongoDB connection.'}
              </p>
            </div>

            {!dbState.connected && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700 mb-4 space-y-2">
                <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-tealbrand-600" />
                  How to connect MongoDB:
                </p>
                <ol className="list-decimal list-inside space-y-1 text-slate-600">
                  <li>Open <code className="bg-white px-1 py-0.5 rounded border border-slate-300">server/.env</code></li>
                  <li>Set <code className="bg-white px-1 py-0.5 rounded border border-slate-300">MONGODB_URI=your_connection_string</code></li>
                  <li>Run <code className="bg-white px-1 py-0.5 rounded border border-slate-300">npm run seed</code> in server to seed doctors</li>
                  <li>Restart server. The badge will turn green automatically!</li>
                </ol>
              </div>
            )}

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-2.5 px-4 bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-medium rounded-xl text-sm transition shadow-sm"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </>
  );
}

