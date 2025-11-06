import React, { memo, useEffect, useState, useCallback } from 'react';
import { IoIosHeartEmpty } from "react-icons/io";
import { PiShoppingBag } from "react-icons/pi";
import { CiStar } from "react-icons/ci";
import SaudiRiyalIcon from '../SaudiRiyalIcon/SaudiRiyalIcon';
import './Username4Char.css';
import UnifiedReviews from '../UnifiedReviews/UnifiedReviews';

const Username4Char = memo(() => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [selectedSort, setSelectedSort] = useState('ترتيب مقترحاتنا');
  const [isMobile, setIsMobile] = useState(false);

  // Render the global ReviewsSlider design on mobile only to avoid affecting desktop.
  useEffect(() => {
    // Avoid SSR issues and keep the listener lightweight
    const mq = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  
  const products = [
    {
      id: 1,
      title: 'يوزر رباعي سناب شات 1000 مشاهدة',
      price: '200',
      range: '1000 مشاهدة',
      badge: '5★',
      image: 'https://cdn.salla.sa/DQYwE/vknfwxMv9gXEyMCt5M6hCQOZIxj59EOlvKq8f2Gl.jpg'
    },
    {
      id: 2,
      title: 'يوزر رباعي انستقرام 500 متابع',
      price: '170',
      range: '500 متابع',
      badge: '5★',
      image: 'https://cdn.salla.sa/DQYwE/vknfwxMv9gXEyMCt5M6hCQOZIxj59EOlvKq8f2Gl.jpg'
    },
    {
      id: 3,
      title: 'يوزر رباعي تيك توك 2000 مشاهدة',
      price: '140',
      range: '2000 مشاهدة',
      badge: '5★',
      image: 'https://cdn.salla.sa/DQYwE/vknfwxMv9gXEyMCt5M6hCQOZIxj59EOlvKq8f2Gl.jpg'
    },
    {
      id: 4,
      title: 'يوزر رباعي تويتر 1000 متابع',
      price: '110',
      range: '1000 متابع',
      badge: '5★',
      image: 'https://cdn.salla.sa/DQYwE/vknfwxMv9gXEyMCt5M6hCQOZIxj59EOlvKq8f2Gl.jpg'
    },
    {
      id: 5,
      title: 'يوزر رباعي فيسبوك 500 إعجاب',
      price: '100',
      range: '500 إعجاب',
      badge: '5★',
      image: 'https://cdn.salla.sa/DQYwE/vknfwxMv9gXEyMCt5M6hCQOZIxj59EOlvKq8f2Gl.jpg'
    },
    {
      id: 6,
      title: 'يوزر رباعي يوتيوب 1000 مشاهدة',
      price: '220',
      range: '1000 مشاهدة',
      badge: '5★',
      image: 'https://cdn.salla.sa/DQYwE/vknfwxMv9gXEyMCt5M6hCQOZIxj59EOlvKq8f2Gl.jpg'
    }
  ];

  const reviews = [
    {
      id: 1,
      name: 'أحمد محمد',
      rating: 5,
      date: 'منذ يومين',
      text: 'خدمات ممتازة وسريعة، أنصح بها بشدة!'
    },
    {
      id: 2,
      name: 'فاطمة علي',
      rating: 5,
      date: 'منذ أسبوع',
      text: 'جودة عالية وأسعار مناسبة، شكراً لكم'
    },
    {
      id: 3,
      name: 'محمد السعيد',
      rating: 5,
      date: 'منذ أسبوعين',
      text: 'خدمة احترافية ومتابعة ممتازة'
    }
  ];

  const getProductCountText = () => {
    return `عرض ${products.length} منتج`;
  };

  const nextReview = useCallback(() => {
    setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const prevReview = useCallback(() => {
    setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  const goToReview = useCallback((index) => {
    setCurrentReviewIndex(index);
  }, []);

  const sortOptions = [
    'ترتيب مقترحاتنا',
    'السعر: من الأقل للأعلى',
    'السعر: من الأعلى للأقل',
    'الأكثر مبيعاً',
    'الأحدث'
  ];

  const handleSortSelect = (option) => {
    setSelectedSort(option);
    setIsDropdownOpen(false);
  };

  return (
    <main className="username-4char">
      <div className="username-4char__container">
        <div className="username-4char__main">
          {/* Sub Navigation */}
          <div className="username-4char__sub-nav">
            <div className="username-4char__dropdown-container">
              <button 
                className="username-4char__sort-btn"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                {selectedSort}
                <span className="username-4char__dropdown-arrow">▼</span>
              </button>
              
              {isDropdownOpen && (
                <div className="username-4char__dropdown-menu">
                  {sortOptions.map((option, index) => (
                    <button
                      key={index}
                      className="username-4char__dropdown-item"
                      onClick={() => handleSortSelect(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="username-4char__counter">
              <span className="username-4char__counter-text">{getProductCountText()}</span>
            </div>
          </div>

          {/* Products Grid */}
          <div className="username-4char__products">
            {products.map((product) => (
              <div key={product.id} className="username-4char__product-card">
                <div className="username-4char__product-header">
                  <div className="username-4char__product-header-image">
                    <img 
                      src={product.image} 
                      alt={product.title}
                    />
                  </div>
                </div>
                
                <div className="username-4char__product-content">
                  <h3 className="username-4char__product-title">{product.title}</h3>
                  <div className="username-4char__product-price">
                    <SaudiRiyalIcon />
                    <span>{product.price}</span>
                  </div>
                  
                  <div className="username-4char__product-actions">
                    <button className="username-4char__favorite-btn">
                      <IoIosHeartEmpty />
                    </button>
                    <button className="username-4char__add-to-cart">
                      <PiShoppingBag />
                      <span>أضف للسلة</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Reviews Section */}
          <UnifiedReviews />
        </div>
      </div>
    </main>
  );
});

export default Username4Char;