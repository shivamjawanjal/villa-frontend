import React, { useState, useContext } from 'react';
import { villaAPI } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const ReviewSection = ({ villa, onReviewAdded }) => {
  const { user } = useContext(AuthContext);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to leave a review');
      return;
    }

    setSubmitting(true);
    try {
      await villaAPI.addReview(villa._id, { rating, comment });
      toast.success('Review submitted successfully!');
      setComment('');
      setRating(5);
      if (onReviewAdded) onReviewAdded();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (num) => {
    return '⭐'.repeat(num) + '☆'.repeat(5 - num);
  };

  return (
    <div className="review-section" style={{ marginTop: '3rem' }}>
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        Guest Reviews 
        {villa.numReviews > 0 && (
          <span style={{ fontSize: '1rem', fontWeight: 'normal', color: '#6c757d' }}>
            ({villa.averageRating.toFixed(1)} / 5 from {villa.numReviews} reviews)
          </span>
        )}
      </h3>

      {/* Review Form */}
      {user && user.role === 'guest' && (
        <div className="card" style={{ marginBottom: '2rem', background: '#f8f9fa' }}>
          <div className="card-body">
            <h4 style={{ marginBottom: '1rem' }}>Write a Review</h4>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Rating</label>
                <div style={{ display: 'flex', gap: '10px', fontSize: '1.5rem', cursor: 'pointer', marginBottom: '1rem' }}>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <span 
                      key={num} 
                      onClick={() => setRating(num)}
                      style={{ color: num <= rating ? '#f1c40f' : '#dee2e6' }}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Your Experience</label>
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell others about your stay..."
                  required
                  rows="3"
                  className="form-control"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Post Review'}
              </button>
              <p style={{ fontSize: '0.8rem', color: '#6c757d', marginTop: '0.5rem' }}>
                Note: You can only review villas you have successfully stayed at.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="reviews-list">
        {villa.reviews && villa.reviews.length > 0 ? (
          villa.reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((review, index) => (
            <div key={index} className="card" style={{ marginBottom: '1rem' }}>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <strong>{review.fullName}</strong>
                  <span style={{ color: '#f1c40f' }}>{renderStars(review.rating)}</span>
                </div>
                <p style={{ color: '#495057', marginBottom: '0.5rem' }}>{review.comment}</p>
                <small style={{ color: '#adb5bd' }}>
                  {new Date(review.createdAt).toLocaleDateString()}
                </small>
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#adb5bd', background: '#f8f9fa', borderRadius: '8px' }}>
            No reviews yet. Be the first to share your experience!
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
