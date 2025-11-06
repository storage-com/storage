import React, { useState, memo } from 'react';
import { IoPersonOutline } from "react-icons/io5";
import './LoginModal.css';

const LoginModal = memo(({ onClose, onSubmit }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      alert('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call to send verification code
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Call the parent component's submit handler
      if (typeof onSubmit === 'function') onSubmit(email);
    } catch (error) {
      console.error('Error sending verification code:', error);
      alert('حدث خطأ في إرسال رمز التحقق');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-modal-overlay">
      <div className="login-modal">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="login-modal__close-btn"
          aria-label="إغلاق"
        >
          ✕
        </button>
        
        {/* User Icon */}
        <div className="login-modal__user-icon">
          <IoPersonOutline />
        </div>
        
        {/* Title */}
        <h2 className="login-modal__title">تسجيل الدخول</h2>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="login-modal__form">
          {/* Email Input */}
          <div className="login-modal__input-group">
            <label className="login-modal__label">البريد الإلكتروني</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="login-modal__input"
              dir="ltr"
              required
              disabled={isSubmitting}
            />
          </div>
          
          {/* Submit Button */}
          <button 
            type="submit"
            disabled={isSubmitting || !email}
            className="login-modal__submit-btn"
          >
            {isSubmitting ? 'جاري الإرسال...' : 'التسجيل'}
          </button>
        </form>
      </div>
    </div>
  );
});

LoginModal.displayName = 'LoginModal';

export default LoginModal;
