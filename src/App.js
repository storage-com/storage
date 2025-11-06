
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProductCard from './Componants/ProductCard/ProductCard';
import Navbar from './Componants/Navbar/Navbar';
import CustomCursor from './Componants/CustomCursor/CustomCursor';
import HeroSlider from './Componants/HeroSlider/HeroSlider';
import FeaturedService from './Componants/FeaturedService/FeaturedService';
import ServicesSlider from './Componants/ServicesSlider/ServicesSlider';
import StepsSection from './Componants/StepsSection/StepsSection';
import Stats from './Componants/Stats/Stats';
import ProductsSlider from './Componants/ProductsSlider/ProductsSlider';
import ContactBar from './Componants/ContactBar/ContactBar';
import WhyChooseUs from './Componants/WhyChooseUs/WhyChooseUs';
import DesignSlider from './Componants/DesignSlider/DesignSlider';
import WebDevSlider from './Componants/WebDevSlider/WebDevSlider';
import PackagesSlider from './Componants/PackagesSlider/PackagesSlider';
import UsernamesSlider from './Componants/UsernamesSlider/UsernamesSlider';
import ReviewsSlider from './Componants/ReviewsSlider/ReviewsSlider';
import Blog from './Componants/Blog/Blog';
import BlogPost from './Componants/BlogPost/BlogPost';
import SnapchatCapture from './Componants/SnapchatCapture/SnapchatCapture';
import SnapchatPoints from './Componants/SnapchatPoints/SnapchatPoints';
import SnapchatStoryViews from './Componants/SnapchatStoryViews/SnapchatStoryViews';
import SnapchatFollowers from './Componants/SnapchatFollowers/SnapchatFollowers';
import SnapchatAccounts from './Componants/SnapchatAccounts/SnapchatAccounts';
import SnapchatAds from './Componants/SnapchatAds/SnapchatAds';
import ViewAll from './Componants/ViewAll/ViewAll';
import SocialViewAll from './Componants/SocialViewAll/SocialViewAll';
import Username3Char from './Componants/Username3Char/Username3Char';
import Username4Char from './Componants/Username4Char/Username4Char';
import SocialMediaServices from './Componants/SocialMediaServices/SocialMediaServices';
import AccountsForSale from './Componants/AccountsForSale/AccountsForSale';
import AdsCampaigns from './Componants/AdsCampaigns/AdsCampaigns';
import Verification from './Componants/Verification/Verification';
import Usernames from './Componants/Usernames/Usernames';
import Footer from './Componants/Footer/Footer';
import WhatsAppButton from './Componants/WhatsAppButton/WhatsAppButton';
import WhyChooseUs2 from './Componants/WhyChooseUs2/WhyChooseUs2';
import AllReviews from './Componants/AllReviews/AllReviews';
import Cart from './Componants/Cart/Cart';
import BottomNavbar from './Componants/BottomNavbar/BottomNavbar';
import { CartProvider } from './contexts/CartContext';
import './App.css';
import { MdNotificationsActive, MdOutlineLogout } from 'react-icons/md';
import { FaShoppingBag } from 'react-icons/fa';
import { GiShoppingCart } from 'react-icons/gi';
import { CiStar } from 'react-icons/ci';
import { CgProfile } from 'react-icons/cg';
import { IoPersonOutline } from 'react-icons/io5';

function App() {
  return (
    <CartProvider>
      <div className="App">
        <CustomCursor />
        <Navbar />
        <main className="App-main">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<PageHome />} />
            <Route path="/notifications" element={<PageNotifications />} />
            <Route path="/orders" element={<PageOrders />} />
            <Route path="/pending-payments" element={<PagePendingPayments />} />
            <Route path="/wishlist" element={<PageWishlist />} />
            <Route path="/account" element={<PageAccount />} />
            <Route path="/service" element={<FeaturedService />} />
            <Route path="/blog" element={<PageBlog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/snapchat-capture" element={<SnapchatCapture />} />
            <Route path="/snapchat-points" element={<SnapchatPoints />} />
            <Route path="/snapchat-story-views" element={<SnapchatStoryViews />} />
            <Route path="/snapchat-followers" element={<SnapchatFollowers />} />
            <Route path="/snapchat-accounts" element={<SnapchatAccounts />} />
            <Route path="/snapchat-ads" element={<SnapchatAds />} />
            <Route path="/view-all" element={<ViewAll />} />
            <Route path="/social-view-all" element={<SocialViewAll />} />
            <Route path="/username-3char" element={<Username3Char />} />
            <Route path="/username-4char" element={<Username4Char />} />
            <Route path="/social-media-services" element={<SocialMediaServices />} />
            <Route path="/accounts-for-sale" element={<AccountsForSale />} />
            <Route path="/ads-campaigns-services" element={<AdsCampaigns />} />
            <Route path="/verification-services" element={<Verification />} />
            <Route path="/usernames-services" element={<Usernames />} />
            <Route path="/social" element={<PageSocial />} />
            <Route path="/accounts-sale" element={<PageAccountsSale />} />
            <Route path="/ads-campaigns" element={<PageAdsCampaigns />} />
            <Route path="/verification" element={<PageVerification />} />
            <Route path="/accounts-management" element={<PageAccountsManagement />} />
            <Route path="/graphic-design" element={<PageGraphicDesign />} />
            <Route path="/web-apps" element={<PageWebApps />} />
            <Route path="/all-reviews" element={<AllReviews />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <WhatsAppButton />
        <Footer />
        <BottomNavbar />
      </div>
    </CartProvider>
  );
}

export default App;

function PageHome(){
  return (
    <>
      <div style={{ width: '80%', margin: '0 auto', position: 'relative', zIndex: 1, marginTop: '-30px' }}>
        <HeroSlider
          height="auto"
          images={[
            "https://cdn.salla.sa/form-builder/b74s2qrmkHMOv45TmvCQuQRj8XChuogEwdPzljiw.jpg",
            "https://cdn.salla.sa/form-builder/ZC7yGMLoPxS0vA4KKKqPscrz8quVH7z3jQTLArwJ.jpg"
          ]}
        />
      </div>
      
      <section className="section" style={{ background: '#343444', padding: 0 }}>
        <div id="services-anchor"></div>
        <ServicesSlider />
      </section>
      
      {/* Featured Service Section */}
      <section className="section" style={{ 
        background: '#1F1F2C', 
        padding: '4rem 0',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <h2 style={{ 
            color: '#ffffff', 
            fontSize: '2.5rem', 
            fontWeight: 'bold', 
            marginBottom: '1rem'
          }}>
            خدمة مميزة
          </h2>
          
          <ProductCard />
        </div>
      </section>
      {/* Featured service after services */}
      
      <StepsSection />
      <Stats />
      
      {/* Image Section after Stats */}
      <section className="image-section" style={{ 
        background: '#1F1F2C', 
        padding: '0.75rem 0', 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ 
          maxWidth: '800px', 
          width: '100%', 
          padding: '0 2rem',
          '@media (max-width: 768px)': {
            padding: '0 1rem'
          }
        }}>
          <img 
            src="https://cdn.salla.sa/form-builder/uyQQNl6lYBFkGGQHN62y4fhIMXRc7ETYgc8RCRZF.jpg" 
            alt="عز"
            style={{ 
              width: '100%', 
              height: 'auto',
              minHeight: '200px',
              objectFit: 'cover',
              objectPosition: 'center',
              borderRadius: '12px',
              boxShadow: '0 6px 25px rgba(247,236,6,0.3)',
              border: '2px solid rgba(247,236,6,0.4)',
              display: 'block'
            }}
          />
        </div>
      </section>
      <WhyChooseUs2 />

      <ProductsSlider />
      <ContactBar />
      
      {/* Image Section for Graphic Design */}
      <section className="image-section" style={{ 
        background: '#1F1F2C', 
        padding: '0.75rem 0', 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ maxWidth: '800px', width: '100%', padding: '0 2rem' }}>
          <img 
            src="https://cdn.salla.sa/form-builder/7F2P1yYlyxF16kG8jLKwe8VBDtK0yqS9ibxXe545.jpg" 
            alt="التصميم الجرافيكي"
            style={{ 
              width: '100%', 
              height: 'auto',
              minHeight: '200px',
              objectFit: 'cover',
              objectPosition: 'center',
              borderRadius: '12px',
              boxShadow: '0 6px 25px rgba(247,236,6,0.3)',
              border: '2px solid rgba(247,236,6,0.4)',
              display: 'block'
            }}
          />
        </div>
      </section>
      
      <DesignSlider />
      
      {/* Image Section under Graphic Design */}
      <section className="image-section" style={{ 
        background: '#1F1F2C', 
        padding: '0.75rem 0', 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{ maxWidth: '1000px', width: '100%', padding: '0 2rem' }}>
          <img 
            src="https://cdn.salla.sa/form-builder/KrI9lZrYT0s2BQMXzu0biOZouvf5YDVAU3K7HBQi.jpg" 
            alt="خدمات التصميم الجرافيكي"
            style={{ 
              width: '100%', 
              height: 'auto',
              minHeight: '200px',
              objectFit: 'cover',
              objectPosition: 'center',
              borderRadius: '12px',
              display: 'block'
            }}
          />
        </div>
      </section>
      
      <WebDevSlider />
      <PackagesSlider />
      <UsernamesSlider />
      <ReviewsSlider />
    </>
  );
}
function PageNotifications(){
  return (
    <section className="section" style={{ background: '#1F1F2C', padding: '2rem 0' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'row-reverse', gap: '1rem' }} dir="rtl">
          {/* Sidebar */}
          <aside style={{ width: '260px', background: '#353545', borderRadius: '12px', overflow: 'hidden' }}>
            <nav>
              <a href="/notifications" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}><MdNotificationsActive /><span>الإشعارات</span></a>
              <a href="/orders" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}><FaShoppingBag /><span>الطلبات</span></a>
              <a href="/pending-payments" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}><GiShoppingCart /><span>طلبات بانتظار الدفع</span></a>
              <a href="/wishlist" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}><CiStar /><span>الأمنيات</span></a>
              <a href="/account" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}><CgProfile /><span>حسابي</span></a>
              <button onClick={() => { try { localStorage.removeItem('userAvatar'); } catch {}; window.location.href='/home'; }} style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', color: '#ABB3BA', padding: '12px 16px', textAlign: 'right' }}><MdOutlineLogout /><span>تسجيل الخروج</span></button>
            </nav>
          </aside>

          {/* Content */}
          <div style={{ flex: 1, background: '#141420', borderRadius: '12px', padding: '24px', minHeight: '300px' }}>
            <h2 style={{ color: '#fff', marginTop: 0, marginBottom: '12px', textAlign: 'center' }}>الإشعارات</h2>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '220px', color: '#ABB3BA' }}>
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#2A2A3B', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                <MdNotificationsActive size={40} />
              </div>
              <p style={{ margin: 0 }}>لا توجد إشعارات</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PageOrders(){
  return (
    <section className="section"><div className="container"><h2>الطلبات</h2><p>قائمة طلباتك.</p></div></section>
  );
}

function PagePendingPayments(){
  return (
    <section className="section"><div className="container"><h2>طلبات بانتظار الدفع</h2><p>طلبات تحتاج لإتمام الدفع.</p></div></section>
  );
}

function PageWishlist(){
  return (
    <section className="section"><div className="container"><h2>قائمة الأمنيات</h2><p>العناصر التي أضفتها للأمنيات.</p></div></section>
  );
}

function PageAccount(){
  const [showDisableModal, setShowDisableModal] = React.useState(false);
  const container = { maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' };
  const card = { background: '#141420', borderRadius: '12px', padding: '24px' };
  const sidebar = { width: '260px', background: '#353545', borderRadius: '12px', overflow: 'hidden' };
  const label = { color: '#cfcfcf', fontSize: 12, marginBottom: 6 };
  const input = { background: '#2a2a3a', border: '2px solid #3b3b4d', color: '#fff', padding: '12px 14px', borderRadius: 10, outline: 'none' };
  const row = { display: 'flex', gap: '12px' };
  const select = { ...input, padding: '12px 10px' };
  const btn = { width: '100%', background: '#F7EC06', color: '#1F1F2C', border: 'none', padding: 14, borderRadius: 12, fontWeight: 800, cursor: 'pointer' };

  const prefixBox = { width: 90, ...select };
  const avatarUrl = (()=>{ try { return localStorage.getItem('userAvatar'); } catch { return null; } })();

  return (
    <section className="section account-page" style={{ background: '#1F1F2C', padding: '2rem 0' }}>
      <div className="container account-container" style={container}>
        <div className="account-layout" style={{ display: 'flex', flexDirection: 'row-reverse', gap: '1rem' }} dir="rtl">
          {/* Sidebar */}
          <aside className="account-sidebar" style={sidebar}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '18px 12px', gap: 10 }}>
              <div style={{ width: 96, height: 96, borderRadius: '50%', background: '#2A2A3B', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {avatarUrl ? (
                  <img src={avatarUrl} alt="user" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <IoPersonOutline size={46} color="#F7EC06" />
                )}
              </div>
            </div>
            <nav>
              <a href="/notifications" style={{ display: 'block', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}>الإشعارات</a>
              <a href="/orders" style={{ display: 'block', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}>الطلبات</a>
              <a href="/pending-payments" style={{ display: 'block', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}>طلبات بانتظار الدفع</a>
              <a href="/wishlist" style={{ display: 'block', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none' }}>الأمنيات</a>
              <a href="/account" style={{ display: 'block', color: '#ABB3BA', padding: '12px 16px', textDecoration: 'none', background: 'rgba(247,236,6,0.08)' }}>حسابي</a>
            </nav>
          </aside>

          {/* Content */}
          <div className="account-content" style={{ flex: 1 }}>
            <div className="account-card" style={card}>
              <h2 style={{ color: '#fff', marginTop: 0, marginBottom: '18px', textAlign: 'center' }}>حسابي</h2>

              {/* Row 1: first/last name */}
              <div className="account-row" style={{ ...row, marginBottom: 12 }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <label style={label}>الاسم الأول</label>
                  <input style={input} placeholder="الاسم الأول" defaultValue="" />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <label style={label}>الاسم الأخير</label>
                  <input style={input} placeholder="الاسم الأخير" defaultValue="" />
                </div>
              </div>

              {/* Row 2: gender / dob */}
              <div className="account-row" style={{ ...row, marginBottom: 12 }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <label style={label}>الجنس</label>
                  <select style={select} defaultValue="">
                    <option value="" disabled>حدد نوع الجنس</option>
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <label style={label}>تاريخ الميلاد</label>
                  <input style={input} type="date" placeholder="أدخل تاريخ الميلاد" />
                </div>
              </div>

              {/* Row 3: phone / email */}
              <div className="account-row" style={{ ...row, marginBottom: 16 }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <label style={label}>رقم الجوال</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <select className="account-prefix" style={prefixBox} defaultValue={'+20'}>
                      <option value={'+20'}>+20</option>
                      <option value={'+966'}>+966</option>
                      <option value={'+971'}>+971</option>
                      <option value={'+974'}>+974</option>
                      <option value={'+965'}>+965</option>
                      <option value={'+968'}>+968</option>
                    </select>
                    <input style={{ ...input, flex: 1 }} dir="ltr" placeholder="1111111111
                    " />
                  </div>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <label style={label}>البريد الإلكتروني</label>
                  <input style={input} dir="ltr" placeholder="name@email.com" />
                </div>
              </div>

              <button className="account-btn" style={btn}>حفظ</button>
            </div>

            {/* Newsletter toggle card */}
            <div className="account-card" style={{ ...card, marginTop: 16 }}>
              <h3 style={{ color: '#fff', marginTop: 0, marginBottom: 8, textAlign: 'right' }}>الرسائل الترويجية</h3>
              <p style={{ color: '#ABB3BA', marginTop: 0, marginBottom: 12, textAlign: 'right' }}>يمكنك التحكم في تفعيل أو تعطيل الرسائل الترويجية القادمة من المتجر.</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked style={{ width: 0, height: 0, position: 'absolute', opacity: 0 }} />
                  <span style={{ width: 50, height: 26, background: '#2a2a3a', borderRadius: 999, position: 'relative', boxShadow: 'inset 0 0 0 2px #3b3b4d' }}>
                    <span style={{ position: 'absolute', top: 3, right: 3, width: 20, height: 20, background: '#F7EC06', borderRadius: '50%' }} />
                  </span>
                </label>
              </div>
            </div>

            {/* Disable account card */}
            <div className="account-card" style={{ ...card, marginTop: 16 }}>
              <h3 style={{ color: '#fff', marginTop: 0, marginBottom: 8, textAlign: 'right' }}>تعطيل الحساب</h3>
              <p style={{ color: '#ABB3BA', marginTop: 0, marginBottom: 12, textAlign: 'right' }}>
                يمكنك إيقاف حسابك مؤقتاً، لن تتمكن من الطلب أو تلقي الإشعارات حتى تعيد تفعيله.
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <button
                  onClick={() => setShowDisableModal(true)}
                  style={{ background: '#F03E3E', color: '#fff', border: 'none', padding: '12px 18px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}
                >
                  تعطيل الحساب
                </button>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" style={{ width: 0, height: 0, position: 'absolute', opacity: 0 }} />
                  <span style={{ width: 50, height: 26, background: '#2a2a3a', borderRadius: 999, position: 'relative', boxShadow: 'inset 0 0 0 2px #3b3b4d' }}>
                    <span style={{ position: 'absolute', top: 3, right: 3, width: 20, height: 20, background: '#F7EC06', borderRadius: '50%' }} />
                  </span>
                </label>
              </div>
            </div>

            {/* Disable Account Modal */}
            {showDisableModal && (
              <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ background: '#1c1c2a', width: '90%', maxWidth: 560, borderRadius: 16, padding: 24, position: 'relative' }} dir="rtl">
                  {/* Close */}
                  <button onClick={() => setShowDisableModal(false)} aria-label="إغلاق" style={{ position: 'absolute', top: 12, left: 12, background: 'transparent', border: 'none', color: '#F7EC06', fontSize: 18, cursor: 'pointer' }}>✕</button>

                  {/* Icon circle */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <div style={{ width: 84, height: 84, borderRadius: '50%', background: '#2a2a3a', border: '2px dashed #666', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: 28 }}>✖</div>
                  </div>

                  <h3 style={{ color: '#fff', textAlign: 'center', margin: '8px 0 4px' }}>تعطيل الحساب</h3>
                  <p style={{ color: '#ABB3BA', textAlign: 'center', margin: 0 }}>تحذير: في حالة تعطيل الحساب، سيتم حذف جميع بياناتك</p>
                  <p style={{ color: '#F03E3E', textAlign: 'center', marginTop: 8, fontSize: 12 }}>نأسف جداً على اتخاذك قرار الرحيل</p>

                  <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
                    <button onClick={() => setShowDisableModal(false)} style={{ flex: 1, background: '#F7EC06', color: '#1F1F2C', border: 'none', padding: '12px 14px', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}>إبقاء الحساب</button>
                    <button onClick={() => { setShowDisableModal(false); alert('تم تعطيل الحساب مؤقتاً'); }} style={{ flex: 1, background: 'transparent', color: '#F7EC06', border: '1.5px solid #F7EC06', padding: '12px 14px', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}>تعطيل الحساب</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function PageBlog(){
  return <Blog />;
}

function PageSocial(){
  return (
    <section className="section"><div className="container"><h2>مواقع التواصل الاجتماعي</h2><p>إدارة الصفحات وزيادة التفاعل.</p></div></section>
  );
}

function PageAccountsSale(){
  return (
    <section className="section"><div className="container"><h2>حسابات للبيع</h2><p>خيارات متنوعة من الحسابات الجاهزة.</p></div></section>
  );
}

function PageAdsCampaigns(){
  return (
    <section className="section"><div className="container"><h2>اداره الحملات الاعلانية</h2><p>إعداد وتحسين حملاتك الإعلانية.</p></div></section>
  );
}

function PageVerification(){
  return (
    <section className="section"><div className="container"><h2>توثيق حسابات ويوزرات</h2><p>خدمات توثيق احترافية.</p></div></section>
  );
}

function PageAccountsManagement(){
  return (
    <section className="section"><div className="container"><h2>اداره حسابات</h2><p>إدارة كاملة لحساباتك.</p></div></section>
  );
}

function PageGraphicDesign(){
  return (
    <section className="section"><div className="container"><h2>التصميم الجرافييكي</h2><p>تصاميم مبدعة وهوية بصرية.</p></div></section>
  );
}

function PageWebApps(){
  return (
    <section className="section"><div className="container"><h2>برمجه الويب والتطبيقات</h2><p>مواقع وتطبيقات عالية الجودة.</p></div></section>
  );
}

function NotFound(){
  return (
    <section className="section"><div className="container"><h2>الصفحة غير موجودة</h2><p>تأكد من الرابط.</p></div></section>
  );
}
