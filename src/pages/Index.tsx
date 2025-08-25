import { useState } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import StatsSection from "@/components/StatsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import CitizenDashboard from "@/components/CitizenDashboard";
import AdminDashboard from "@/components/AdminDashboard";

type ViewType = 'home' | 'citizen' | 'admin';

const Index = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');

  if (currentView === 'citizen') {
    return <CitizenDashboard onBack={() => setCurrentView('home')} />;
  }

  if (currentView === 'admin') {
    return <AdminDashboard onBack={() => setCurrentView('home')} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation onCitizenClick={() => setCurrentView('citizen')} onAdminClick={() => setCurrentView('admin')} />
      <HeroSection onCitizenClick={() => setCurrentView('citizen')} onAdminClick={() => setCurrentView('admin')} />
      <FeaturesSection />
      <StatsSection />
      <CTASection onCitizenClick={() => setCurrentView('citizen')} />
      <Footer />
    </div>
  );
};

export default Index;
