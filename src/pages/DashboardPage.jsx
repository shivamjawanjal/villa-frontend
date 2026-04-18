import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { villaAPI, bookingAPI, calendarAPI } from '../services/api';
import VillaEditor from '../components/Owner/VillaEditor';
import PriceManager from '../components/Owner/PriceManager';
import BookingsList from '../components/Owner/BookingsList';
import AnalyticsTab from '../components/Dashboard/AnalyticsTab';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [villa, setVilla] = useState(null);
  const [stats, setStats] = useState(null);
  const [blockedDates, setBlockedDates] = useState([]);
  const [blockForm, setBlockForm] = useState({ startDate: '', endDate: '', reason: 'owner_use', notes: '' });

  useEffect(() => {
    fetchVilla();
    fetchStats();
    fetchBlockedDates();
  }, []);

  const fetchVilla = async () => {
    try {
      const { data } = await villaAPI.getVilla();
      setVilla(data);
    } catch (error) { /* villa may not exist yet */ }
  };

  const fetchStats = async () => {
    try {
      const { data } = await bookingAPI.getStats();
      setStats(data);
    } catch (error) {
      setStats({ totalBookings: 0, totalRevenue: 0, occupancyRate: 0, pendingBookings: 0, confirmedBookings: 0 });
    }
  };

  const fetchBlockedDates = async () => {
    try {
      const { data } = await calendarAPI.getBlockedDates();
      setBlockedDates(data);
    } catch (error) { /* ignore */ }
  };

  const handleBlockDates = async (e) => {
    e.preventDefault();
    try {
      await calendarAPI.blockDates(blockForm);
      toast.success('Dates blocked successfully');
      setBlockForm({ startDate: '', endDate: '', reason: 'owner_use', notes: '' });
      fetchBlockedDates();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to block dates');
    }
  };

  const handleUnblock = async (id) => {
    try {
      await calendarAPI.unblockDates(id);
      toast.success('Dates unblocked');
      fetchBlockedDates();
    } catch (error) {
      toast.error('Failed to unblock dates');
    }
  };

  const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'analytics', label: '📈 Analytics' },
    { key: 'villa', label: '🏡 Villa Details' },
    { key: 'prices', label: '💰 Prices' },
    { key: 'bookings', label: '📋 Bookings' },
    { key: 'history_link', label: '📜 Full History' },
    { key: 'calendar', label: '📅 Block Dates' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-sidebar">
        <h3>Dashboard</h3>
        <nav>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={activeTab === tab.key ? 'active' : ''}
              onClick={() => {
                if (tab.key === 'history_link') {
                  navigate('/history');
                } else {
                  setActiveTab(tab.key);
                }
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="dashboard-content">
        {/* ── Overview ── */}
        {activeTab === 'overview' && (
          <div>
            <h2>Welcome back, {user?.fullName} 👋</h2>
            {stats && (
              <div className="stats-grid">
                <div className="stat-card">
                  <h4>Total Bookings</h4>
                  <div className="stat-value">{stats.totalBookings}</div>
                </div>
                <div className="stat-card">
                  <h4>Total Revenue</h4>
                  <div className="stat-value">${stats.totalRevenue.toLocaleString()}</div>
                </div>
                <div className="stat-card">
                  <h4>Occupancy (90d)</h4>
                  <div className="stat-value">{stats.occupancyRate}%</div>
                </div>
                <div className="stat-card">
                  <h4>Pending</h4>
                  <div className="stat-value">{stats.pendingBookings}</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Analytics ── */}
        {activeTab === 'analytics' && <AnalyticsTab />}

        {/* ── Villa Editor ── */}
        {activeTab === 'villa' && (
          villa ? <VillaEditor villa={villa} onUpdate={fetchVilla} /> : <p>No villa data. Save villa details to get started.</p>
        )}

        {/* ── Price Manager ── */}
        {activeTab === 'prices' && <PriceManager />}

        {/* ── Bookings List ── */}
        {activeTab === 'bookings' && <BookingsList />}

        {/* ── Block Dates ── */}
        {activeTab === 'calendar' && (
          <div>
            <h2>Block / Unblock Dates</h2>

            <div className="block-form">
              <h4>Block New Dates</h4>
              <form onSubmit={handleBlockDates}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Start Date</label>
                    <input type="date" value={blockForm.startDate} onChange={(e) => setBlockForm({ ...blockForm, startDate: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label>End Date</label>
                    <input type="date" value={blockForm.endDate} onChange={(e) => setBlockForm({ ...blockForm, endDate: e.target.value })} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Reason</label>
                    <select value={blockForm.reason} onChange={(e) => setBlockForm({ ...blockForm, reason: e.target.value })}>
                      <option value="maintenance">Maintenance</option>
                      <option value="owner_use">Owner Use</option>
                      <option value="private_event">Private Event</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Notes</label>
                    <input type="text" value={blockForm.notes} onChange={(e) => setBlockForm({ ...blockForm, notes: e.target.value })} placeholder="Optional notes" />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">Block Dates</button>
              </form>
            </div>

            <h3 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Currently Blocked Dates</h3>
            {blockedDates.length === 0 ? (
              <div className="empty-state"><p>No dates are currently blocked.</p></div>
            ) : (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Start</th>
                      <th>End</th>
                      <th>Reason</th>
                      <th>Notes</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blockedDates.map((bd) => (
                      <tr key={bd._id}>
                        <td>{new Date(bd.startDate).toLocaleDateString()}</td>
                        <td>{new Date(bd.endDate).toLocaleDateString()}</td>
                        <td><span className="badge badge-pending">{bd.reason}</span></td>
                        <td>{bd.notes || '—'}</td>
                        <td>
                          <button className="btn btn-danger btn-sm" onClick={() => handleUnblock(bd._id)}>
                            Unblock
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;