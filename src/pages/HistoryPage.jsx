import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { bookingAPI } from '../services/api';
import toast from 'react-hot-toast';

const HistoryPage = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await bookingAPI.getAll();
      setBookings(data);
    } catch (error) {
      toast.error('Failed to load booking history');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await bookingAPI.cancel(id, 'Cancelled by user from history');
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const now = new Date();
  
  const upcomingBookings = bookings.filter(b => {
    const checkIn = new Date(b.checkInDate);
    return checkIn >= now && b.status !== 'cancelled';
  });

  const pastBookings = bookings.filter(b => {
    const checkOut = new Date(b.checkOutDate);
    const checkIn = new Date(b.checkInDate);
    return checkOut < now || b.status === 'cancelled' || b.status === 'completed';
  });

  const getBadgeClass = (status) => {
    const map = { 
      pending: 'badge-pending', 
      confirmed: 'badge-confirmed', 
      cancelled: 'badge-cancelled', 
      completed: 'badge-completed' 
    };
    return map[status] || 'badge-pending';
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="section-header">
        <h2>Booking History</h2>
        <p>{user?.role === 'owner' ? 'View all bookings for your villa' : 'Track your past and upcoming stays'}</p>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: '0' }}>
          <div className="tabs" style={{ display: 'flex', borderBottom: '1px solid var(--gray-200)' }}>
            <button 
              className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
              onClick={() => setActiveTab('upcoming')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                color: activeTab === 'upcoming' ? 'var(--primary)' : 'var(--gray-500)',
                borderBottom: activeTab === 'upcoming' ? '2px solid var(--primary)' : '2px solid transparent',
                transition: 'all 0.3s'
              }}
            >
              Upcoming ({upcomingBookings.length})
            </button>
            <button 
              className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
              onClick={() => setActiveTab('past')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                color: activeTab === 'past' ? 'var(--primary)' : 'var(--gray-500)',
                borderBottom: activeTab === 'past' ? '2px solid var(--primary)' : '2px solid transparent',
                transition: 'all 0.3s'
              }}
            >
              Past & Cancelled ({pastBookings.length})
            </button>
          </div>

          <div className="tab-content" style={{ padding: '1.5rem' }}>
            {activeTab === 'upcoming' ? (
              upcomingBookings.length === 0 ? (
                <div className="empty-state">
                  <p>No upcoming bookings found.</p>
                </div>
              ) : (
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {user?.role === 'owner' && <th>Guest</th>}
                        <th>Check-in</th>
                        <th>Check-out</th>
                        <th>Nights</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {upcomingBookings.map((b) => (
                        <tr key={b._id}>
                          {user?.role === 'owner' && (
                            <td>
                              <div>{b.guestDetails?.fullName || b.guestId?.fullName || '—'}</div>
                              <small style={{ color: '#868e96' }}>{b.guestDetails?.email || b.guestId?.email || ''}</small>
                            </td>
                          )}
                          <td>{new Date(b.checkInDate).toLocaleDateString()}</td>
                          <td>{new Date(b.checkOutDate).toLocaleDateString()}</td>
                          <td>{b.totalNights}</td>
                          <td><strong>${b.totalPrice}</strong></td>
                          <td><span className={`badge ${getBadgeClass(b.status)}`}>{b.status}</span></td>
                          <td>
                            {(b.status === 'pending' || b.status === 'confirmed') && (
                              <button className="btn btn-danger btn-sm" onClick={() => handleCancelBooking(b._id)}>
                                Cancel
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : (
              pastBookings.length === 0 ? (
                <div className="empty-state">
                  <p>No past bookings found.</p>
                </div>
              ) : (
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {user?.role === 'owner' && <th>Guest</th>}
                        <th>Check-in</th>
                        <th>Check-out</th>
                        <th>Nights</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pastBookings.map((b) => (
                        <tr key={b._id}>
                          {user?.role === 'owner' && (
                            <td>
                              <div>{b.guestDetails?.fullName || b.guestId?.fullName || '—'}</div>
                              <small style={{ color: '#868e96' }}>{b.guestDetails?.email || b.guestId?.email || ''}</small>
                            </td>
                          )}
                          <td>{new Date(b.checkInDate).toLocaleDateString()}</td>
                          <td>{new Date(b.checkOutDate).toLocaleDateString()}</td>
                          <td>{b.totalNights}</td>
                          <td><strong>${b.totalPrice}</strong></td>
                          <td><span className={`badge ${getBadgeClass(b.status)}`}>{b.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
