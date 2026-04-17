import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { authAPI, bookingAPI } from '../services/api';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [updating, setUpdating] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.fullName || '',
        phone: user.phone || '',
      }));
      fetchMyBookings();
    }
  }, [user]);

  const fetchMyBookings = async () => {
    try {
      const { data } = await bookingAPI.getAll();
      setBookings(data);
    } catch (error) { /* ignore */ }
    finally { setLoadingBookings(false); }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setUpdating(true);
    try {
      const updateData = { fullName: formData.fullName, phone: formData.phone };
      if (formData.newPassword) updateData.password = formData.newPassword;
      await authAPI.updateProfile(updateData);
      toast.success('Profile updated');
      setFormData((prev) => ({ ...prev, newPassword: '', confirmPassword: '' }));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setUpdating(false);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await bookingAPI.cancel(id, 'Cancelled by guest');
      toast.success('Booking cancelled');
      fetchMyBookings();
    } catch (error) {
      toast.error('Failed to cancel booking');
    }
  };

  const getBadgeClass = (status) => {
    const map = { pending: 'badge-pending', confirmed: 'badge-confirmed', cancelled: 'badge-cancelled', completed: 'badge-completed' };
    return map[status] || 'badge-pending';
  };

  return (
    <div>
      <div className="section-header">
        <h2>My Profile</h2>
        <p>Manage your account and view your bookings</p>
      </div>

      {/* Profile Form */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="card-body">
          <h3 style={{ marginBottom: '1.5rem' }}>Account Details</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={user?.email} disabled />
              </div>
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
            </div>
            <hr style={{ margin: '1.5rem 0', border: 'none', borderTop: '1px solid #e9ecef' }} />
            <h4 style={{ marginBottom: '1rem', color: '#495057' }}>Change Password</h4>
            <div className="form-row">
              <div className="form-group">
                <label>New Password</label>
                <input type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} placeholder="Leave blank to keep current" />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={updating}>
              {updating ? 'Saving…' : 'Update Profile'}
            </button>
          </form>
        </div>
      </div>

      {/* My Bookings */}
      {user?.role !== 'owner' && (
        <div className="card">
          <div className="card-body">
            <h3 style={{ marginBottom: '1.5rem' }}>My Bookings</h3>
            
            {/* Success messages for confirmed bookings */}
            {!loadingBookings && bookings.filter(b => b.status === 'confirmed').map(b => (
              <div key={`alert-${b._id}`} style={{ backgroundColor: '#d4edda', color: '#155724', padding: '1rem', borderRadius: '5px', marginBottom: '1rem', border: '1px solid #c3e6cb' }}>
                <strong>🎉 Great news!</strong> Your selected dates ({new Date(b.checkInDate).toLocaleDateString()} to {new Date(b.checkOutDate).toLocaleDateString()}) were approved and it was booked for you!
              </div>
            ))}

            {loadingBookings ? (
              <p>Loading…</p>
            ) : bookings.length === 0 ? (
              <div className="empty-state"><p>You have no bookings yet.</p></div>
            ) : (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Check-in</th>
                      <th>Check-out</th>
                      <th>Nights</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b._id}>
                        <td>{new Date(b.checkInDate).toLocaleDateString()}</td>
                        <td>{new Date(b.checkOutDate).toLocaleDateString()}</td>
                        <td>{b.totalNights}</td>
                        <td>${b.totalPrice}</td>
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
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;