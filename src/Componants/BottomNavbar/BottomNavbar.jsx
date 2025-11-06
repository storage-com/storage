import React, { useState } from 'react';
import { AiOutlineAppstoreAdd } from "react-icons/ai";
import { IoPersonOutline } from "react-icons/io5";
import { PiShoppingBag } from "react-icons/pi";
import { CiSearch } from "react-icons/ci";
import { IoHomeOutline } from "react-icons/io5";
import { MdNotificationsActive, MdOutlineLogout } from "react-icons/md";
import { FaShoppingBag } from "react-icons/fa";
import { GiShoppingCart } from "react-icons/gi";
import { CiStar } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import LoginModal from '../LoginModal/LoginModal';
import VerificationCodePopup from '../VerificationCodePopup/VerificationCodePopup';
import AccountDetailsPopup from '../AccountDetailsPopup/AccountDetailsPopup';
import './BottomNavbar.css';

const BottomNavbar = () => {
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [showAccountBar, setShowAccountBar] = useState(false); // mobile login bar
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showVerificationPopup, setShowVerificationPopup] = useState(false);
  const [showAccountDetails, setShowAccountDetails] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userAvatar] = useState(() => {
    // Read avatar from localStorage to decide which icon to render
    try { return localStorage.getItem('userAvatar') || null; } catch { return null; }
  });
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Open menu function for categories
  const handleCategoriesClick = (e) => {
    e.preventDefault();
    // Trigger hamburger menu click using ID
    const hamburgerBtn = document.getElementById('hamburger-menu-btn');
    if (hamburgerBtn && typeof hamburgerBtn.click === 'function') {
      hamburgerBtn.click();
    }
  };

  // Open login modal function
  const handleAccountClick = (e) => {
    e.preventDefault();
    // Prefer triggering existing web behavior if available
    const accountIcon = document.getElementById('navbar-account-icon');
    if (accountIcon && typeof accountIcon.click === 'function') {
      if (!userAvatar) {
        accountIcon.click();
      } else {
        setShowUserMenu((v) => !v);
      }
      return;
    }
    // Fallback for responsive/mobile: open login modal
    setShowLoginModal(true);
  };

  // Handle email submit
  const handleEmailSubmit = (email) => {
    setUserEmail(email);
    setShowLoginModal(false);
    setShowVerificationPopup(true);
  };

  // Handle verification close
  const handleVerificationClose = () => {
    setShowVerificationPopup(false);
  };

  // Handle verification
  const handleVerification = async (code) => {
    console.log('Verifying code:', code, 'for email:', userEmail);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // For demo purposes, accept any 4-digit code
    if (code.length === 4) {
      setShowVerificationPopup(false);
      setShowAccountDetails(true);
    } else {
      throw new Error('كود التحقق غير صحيح');
    }
  };

  // Handle resend code
  const handleResendCode = async () => {
    console.log('Resending verification code to:', userEmail);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    alert('تم إرسال رمز التحقق الجديد');
  };

  const handleAccountDetailsClose = () => {
    setShowAccountDetails(false);
    setUserEmail('');
  };

  const handleAccountDetailsSubmit = async (data) => {
    console.log('Submitting account details', data);
    await new Promise(resolve => setTimeout(resolve, 800));
    setShowAccountDetails(false);
    setUserEmail('');
    // Persist avatar and redirect to home; Navbar will pick it up
    const avatarUrl = 'https://tse1.mm.bing.net/th/id/OIP.srNFFzORAaERcWvhwgPzVAHaHa?pid=Api&P=0&h=220';
    try { localStorage.setItem('userAvatar', avatarUrl); } catch {}
    window.location.href = '/home';
  };

  // Open search bar function
  const handleSearchClick = (e) => {
    e.preventDefault();
    setShowSearchBar(true);
  };

  // Close search bar function
  const toggleSearchBar = () => {
    setShowSearchBar(false);
  };


  return (
    <nav className="bottom-navbar">
      <div className="bottom-navbar__container">
        
        {/* حسابي */}
        <button onClick={handleAccountClick} className="bottom-navbar__item relative">
          {userAvatar ? (
            <img src={userAvatar} alt="User" className="bottom-navbar__icon rounded-full object-cover" />
          ) : (
            <IoPersonOutline className="bottom-navbar__icon" />
          )}
          <span className="bottom-navbar__label">حسابي</span>

           {showUserMenu && (
            <div dir="rtl" className="absolute bottom-12 right-0 w-60 bg-[#141420] border border-[rgba(247,236,6,0.2)] rounded-xl shadow-[0_8px_20px_rgba(31,31,44,0.3)] overflow-hidden z-[2000] text-right">
               <a href="/notifications" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-[#ABB3BA] hover:bg-[rgba(247,236,6,0.08)]"><MdNotificationsActive className="text-[#ABB3BA]" /><span>الإشعارات</span></a>
               <a href="/orders" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-[#ABB3BA] hover:bg-[rgba(247,236,6,0.08)]"><FaShoppingBag className="text-[#ABB3BA]" /><span>الطلبات</span></a>
               <a href="/pending-payments" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-[#ABB3BA] hover:bg-[rgba(247,236,6,0.08)]"><GiShoppingCart className="text-[#ABB3BA]" /><span>طلبات بانتظار الدفع</span></a>
               <a href="/wishlist" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-[#ABB3BA] hover:bg-[rgba(247,236,6,0.08)]"><CiStar className="text-[#ABB3BA]" /><span>الأمنيات</span></a>
               <a href="/account" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-[#ABB3BA] hover:bg-[rgba(247,236,6,0.08)]"><CgProfile className="text-[#ABB3BA]" /><span>حسابي</span></a>
               <button onClick={() => { try { localStorage.removeItem('userAvatar'); } catch {}; setShowUserMenu(false); window.location.href='/home'; }} className="w-full flex items-center gap-2 justify-start px-4 py-2 text-sm text-[#ABB3BA] hover:bg-[rgba(247,236,6,0.08)]"><MdOutlineLogout /><span>تسجيل خروج</span></button>
            </div>
          )}
        </button>

        {/* السلة */}
        <a href="/cart" className="bottom-navbar__item">
          <div className="bottom-navbar__cart-wrapper">
            <PiShoppingBag className="bottom-navbar__icon" />
            <span className="bottom-navbar__cart-badge">0</span>
          </div>
          <span className="bottom-navbar__label">السلة</span>
        </a>

        {/* التصنيفات */}
        <button onClick={handleCategoriesClick} className="bottom-navbar__item bottom-navbar__item--active">
          <AiOutlineAppstoreAdd className="bottom-navbar__icon" />
          <span className="bottom-navbar__label">التصنيفات</span>
        </button>

        {/* البحث */}
        <button onClick={handleSearchClick} className="bottom-navbar__item">
          <CiSearch className="bottom-navbar__icon" />
          <span className="bottom-navbar__label">بحث</span>
        </button>

        {/* الرئيسية */}
        <a href="/" className="bottom-navbar__item">
          <IoHomeOutline className="bottom-navbar__icon" />
          <span className="bottom-navbar__label">الرئيسية</span>
        </a>

      </div>

      {/* Search Modal */}
      {showSearchBar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[9999] flex items-center justify-center">
          <div className="relative w-full max-w-2xl mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder="ادخل كلمة البحث"
                className="w-full bg-white text-gray-800 px-4 py-3 pr-12 md:px-6 md:py-4 md:pr-16 rounded-xl border border-gray-200 focus:outline-none focus:border-[#F7EC06] focus:ring-2 focus:ring-[#F7EC06] focus:ring-opacity-20 text-base md:text-lg shadow-lg"
                dir="rtl"
                autoFocus
              />
              <CiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl md:text-2xl" />
              <button
                onClick={toggleSearchBar}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl md:text-2xl hover:text-gray-600 transition-colors duration-200"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal 
          onClose={() => setShowLoginModal(false)}
          onSubmit={handleEmailSubmit}
        />
      )}

      {/* Verification Code Popup */}
      <VerificationCodePopup
        isOpen={showVerificationPopup}
        onClose={handleVerificationClose}
        email={userEmail}
        onVerify={handleVerification}
        onResend={handleResendCode}
      />

      {/* Account Details Popup */}
      <AccountDetailsPopup
        isOpen={showAccountDetails}
        onClose={handleAccountDetailsClose}
        onSubmit={handleAccountDetailsSubmit}
        email={userEmail}
      />
    </nav>
  );
};

export default BottomNavbar;
