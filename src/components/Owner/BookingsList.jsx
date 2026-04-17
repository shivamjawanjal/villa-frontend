import React, { useState, useEffect } from 'react';
import { bookingAPI } from '../../services/api';
import toast from 'react-hot-toast';

const BookingsList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await bookingAPI.getAll();
      setBookings(data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (id) => {
    try {
      await bookingAPI.confirm(id);
      toast.success('Booking confirmed');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to confirm');
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await bookingAPI.cancel(id, 'Cancelled by owner');
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (error) {
      toast.error('Failed to cancel');
    }
  };

  const getBadgeClass = (status) => {
    const map = { pending: 'badge-pending', confirmed: 'badge-confirmed', cancelled: 'badge-cancelled', completed: 'badge-completed' };
    return map[status] || 'badge-pending';
  };

  if (loading) return <p>Loading bookings…</p>;

  return (
    <div>
      <h2>All Bookings</h2>
      {bookings.length === 0 ? (
        <div className="empty-state"><p>No bookings yet.</p></div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Guests</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>
                    <div>{b.guestDetails?.fullName || b.guestId?.fullName || '—'}</div>
                    <small style={{ color: '#868e96' }}>{b.guestDetails?.email || b.guestId?.email || ''}</small>
                  </td>
                  <td>{new Date(b.checkInDate).toLocaleDateString()}</td>
                  <td>{new Date(b.checkOutDate).toLocaleDateString()}</td>
                  <td>{b.numberOfGuests}</td>
                  <td><strong>${b.totalPrice}</strong></td>
                  <td><span className={`badge ${getBadgeClass(b.status)}`}>{b.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {b.status === 'pending' && (
                        <button className="btn btn-success btn-sm" onClick={() => handleConfirm(b._id)}>Confirm</button>
                      )}
                      {(b.status === 'pending' || b.status === 'confirmed') && (
                        <button className="btn btn-danger btn-sm" onClick={() => handleCancel(b._id)}>Cancel</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookingsList;
