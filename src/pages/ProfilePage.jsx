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

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.fullName || '',
        phone: user.phone || '',
      }));
    }
  }, [user]);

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

  const [showDeleteOTP, setShowDeleteOTP] = useState(false);
  const [deleteOTP, setDeleteOTP] = useState('');

  const handleRequestDelete = async () => {
    if (!window.confirm('WARNING: Are you sure you want to delete your account? This action cannot be undone.')) return;
    
    try {
      await authAPI.requestDeleteOTP();
      toast.success('A verification code has been sent to your email.');
      setShowDeleteOTP(true);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to request deletion code');
    }
  };

  const handleConfirmDelete = async (e) => {
    e.preventDefault();
    if (deleteOTP.length !== 6) {
      toast.error('Please enter a 6-digit code');
      return;
    }

    try {
      await authAPI.deleteProfile(deleteOTP);
      toast.success('Account deleted successfully');
      localStorage.removeItem('token');
      window.location.href = '/login';
    } catch (error) {
      toast.error(error.response?.data?.message || 'Deletion failed');
    }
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
            
            {!showDeleteOTP ? (
              <button 
                type="button" 
                className="btn btn-link" 
                onClick={handleRequestDelete}
                style={{ color: '#e74c3c', marginLeft: '1rem', fontSize: '0.9rem' }}
              >
                Delete Account
              </button>
            ) : (
              <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#fff5f5', borderRadius: '8px', border: '1px solid #feb2b2' }}>
                <p style={{ color: '#c53030', fontWeight: '600', marginBottom: '0.5rem' }}>Enter 6-digit code to delete account:</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input 
                    type="text" 
                    value={deleteOTP} 
                    onChange={(e) => setDeleteOTP(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="123456"
                    style={{ width: '120px', textAlign: 'center', fontWeight: 'bold' }}
                  />
                  <button onClick={handleConfirmDelete} className="btn btn-danger btn-sm">Confirm Permanent Delete</button>
                  <button onClick={() => setShowDeleteOTP(false)} className="btn btn-link btn-sm" style={{ color: '#718096' }}>Cancel</button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* My Bookings Link */}
      {user?.role !== 'owner' && (
        <div className="card">
          <div className="card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ marginBottom: '0.5rem' }}>My Bookings</h3>
                <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>View your past and upcoming villa stays.</p>
              </div>
              <a href="/history" className="btn btn-outline">View History</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;