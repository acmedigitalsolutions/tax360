import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Location from './pages/Location';
import ServiceFinancialGrowth from './pages/ServiceFinancialGrowth';
import ServicePayroll from './pages/ServicePayroll';
import ServiceCRA from './pages/ServiceCRA';
import ServiceRentalRebates from './pages/ServiceRentalRebates';
import ServiceLoans from './pages/ServiceLoans';
import ServiceBusinessPlans from './pages/ServiceBusinessPlans';
import ServiceIncorporation from './pages/ServiceIncorporation';
import ServiceTaxReturns from './pages/ServiceTaxReturns';
import ServiceEstatePlanning from './pages/ServiceEstatePlanning';
import { PageView } from './types';

const App = () => {
  const [currentView, setCurrentView] = useState<PageView>('home');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={setCurrentView} />;
      case 'services':
        return <Services onNavigate={setCurrentView} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'location':
        return <Location />;
      case 'service-financial-growth':
        return <ServiceFinancialGrowth onNavigate={setCurrentView} />;
      case 'service-payroll':
        return <ServicePayroll onNavigate={setCurrentView} />;
      case 'service-cra':
        return <ServiceCRA onNavigate={setCurrentView} />;
      case 'service-rental-rebates':
        return <ServiceRentalRebates onNavigate={setCurrentView} />;
      case 'service-loans-mortgages':
        return <ServiceLoans onNavigate={setCurrentView} />;
      case 'service-business-plans':
        return <ServiceBusinessPlans onNavigate={setCurrentView} />;
      case 'service-incorporation':
        return <ServiceIncorporation onNavigate={setCurrentView} />;
      case 'service-tax-returns':
        return <ServiceTaxReturns onNavigate={setCurrentView} />;
      case 'service-estate-planning':
        return <ServiceEstatePlanning onNavigate={setCurrentView} />;
      default:
        return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-grow">
        {renderView()}
      </main>

      <Footer onNavigate={setCurrentView} />
    </div>
  );
};

export default App;