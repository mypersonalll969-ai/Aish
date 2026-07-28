import React, { useState } from 'react';
import { Header } from './components/Header';
import { NavigationTabs } from './components/NavigationTabs';
import { HomeDashboard } from './components/Dashboard/HomeDashboard';
import { StoreFrontBuilder } from './components/Store/StoreFrontBuilder';
import { ProductManager } from './components/Products/ProductManager';
import { ServicesManager } from './components/Services/ServicesManager';
import { LiveCustomerCheckoutModal } from './components/Checkout/LiveCustomerCheckoutModal';
import { PaymentsGST } from './components/Payments/PaymentsGST';
import { MarketingHub } from './components/Marketing/MarketingHub';
import { AnalyticsDeepDive } from './components/Analytics/AnalyticsDeepDive';
import { AIToolsStudio } from './components/AIFeatures/AIToolsStudio';
import { AdminPanel } from './components/Admin/AdminPanel';
import { CreatorOnboardingModal } from './components/Onboarding/CreatorOnboardingModal';

import { 
  initialProfile as initialCreatorProfile, 
  initialProducts, 
  initialServices, 
  initialCampaigns, 
  initialAffiliates,
  initialCustomers as recentCustomers
} from './data/mockData';
import { DigitalProduct, ServiceBooking } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);

  // Core platform states
  const [profile, setProfile] = useState(initialCreatorProfile);
  const [products, setProducts] = useState<DigitalProduct[]>(initialProducts);
  const [services, setServices] = useState<ServiceBooking[]>(initialServices);
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [affiliates, setAffiliates] = useState(initialAffiliates);
  const [customers, setCustomers] = useState(recentCustomers);

  // Modal triggers
  const [checkoutItem, setCheckoutItem] = useState<DigitalProduct | ServiceBooking | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const handleOpenCheckout = (item: DigitalProduct | ServiceBooking) => {
    setCheckoutItem(item);
  };

  const handlePaymentSuccess = (newCustomer: any) => {
    setCustomers([newCustomer, ...customers]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white antialiased relative">
      {/* Background glow effects */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <Header
        profile={profile}
        deviceMode={deviceMode}
        setDeviceMode={setDeviceMode}
        onOpenOnboarding={() => setShowOnboarding(true)}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        {/* Navigation Tabs */}
        <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Tab Views */}
        {activeTab === 'dashboard' && (
          <HomeDashboard
            products={products}
            customers={customers}
            onNavigateTab={setActiveTab}
            onOpenCheckoutForProduct={handleOpenCheckout}
            onOpenInvoiceModal={(cust) => {
              const matchingProduct = products[0];
              if (matchingProduct) handleOpenCheckout(matchingProduct);
            }}
          />
        )}

        {activeTab === 'storefront' && (
          <StoreFrontBuilder
            profile={profile}
            setProfile={setProfile}
            products={products}
            services={services}
            onOpenCheckoutForProduct={handleOpenCheckout}
            onOpenCheckoutForService={handleOpenCheckout}
          />
        )}

        {activeTab === 'products' && (
          <ProductManager
            products={products}
            setProducts={setProducts}
            onOpenCheckoutForProduct={handleOpenCheckout}
          />
        )}

        {activeTab === 'services' && (
          <ServicesManager
            services={services}
            setServices={setServices}
            onOpenCheckoutForService={handleOpenCheckout}
          />
        )}

        {activeTab === 'payments' && (
          <PaymentsGST profile={profile} setProfile={setProfile} />
        )}

        {activeTab === 'marketing' && (
          <MarketingHub
            campaigns={campaigns}
            setCampaigns={setCampaigns}
            affiliates={affiliates}
            setAffiliates={setAffiliates}
          />
        )}

        {activeTab === 'analytics' && <AnalyticsDeepDive />}

        {activeTab === 'ai-studio' && <AIToolsStudio />}

        {activeTab === 'admin' && <AdminPanel />}
      </main>

      {/* Customer Checkout Modal */}
      {checkoutItem && (
        <LiveCustomerCheckoutModal
          item={checkoutItem}
          onClose={() => setCheckoutItem(null)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* Onboarding Wizard Modal */}
      {showOnboarding && (
        <CreatorOnboardingModal
          profile={profile}
          setProfile={setProfile}
          onClose={() => setShowOnboarding(false)}
        />
      )}
    </div>
  );
}

