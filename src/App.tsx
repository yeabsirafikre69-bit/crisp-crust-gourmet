import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { MenuSection } from './components/MenuSection';
import { CustomizerModal } from './components/CustomizerModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { KitchenAdminDashboard } from './components/KitchenAdminDashboard';
import { AuthModal } from './components/AuthModal';
import { UserProfileView } from './components/UserProfileView';
import { PromotionalBanners } from './components/PromotionalBanners';
import { ReviewsSection } from './components/ReviewsSection';
import { SeoFooter } from './components/SeoFooter';
import { NotificationToast } from './components/NotificationToast';

const MainContent: React.FC = () => {
  const { currentView } = useApp();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      <Header />

      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroBanner />
            <PromotionalBanners />
            <MenuSection />
            <ReviewsSection />
          </>
        )}

        {currentView === 'menu' && (
          <>
            <MenuSection />
            <PromotionalBanners />
          </>
        )}

        {currentView === 'checkout' && <CheckoutView />}

        {currentView === 'tracking' && <OrderTrackingView />}

        {currentView === 'admin' && <KitchenAdminDashboard />}

        {currentView === 'profile' && <UserProfileView />}
      </main>

      <SeoFooter />

      {/* Global Modals & Overlay Drawers */}
      <CustomizerModal />
      <CartDrawer />
      <AuthModal />
      <NotificationToast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
