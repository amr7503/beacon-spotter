import { Smartphone, Shield, Trophy, BarChart3, Camera, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import citizenMockup from "@/assets/citizen-app-mockup.jpg";
import adminMockup from "@/assets/admin-dashboard-mockup.jpg";

const FeaturesSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Two Powerful Interfaces
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Seamlessly connect citizens and administrators with AI-powered detection and gamified reporting
          </p>
        </div>

        {/* Citizen App Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent-light text-accent-foreground text-sm font-medium">
              <Smartphone className="w-4 h-4 mr-2" />
              For Citizens
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-foreground">
              Gamified Mobile <span className="text-accent">Reporting</span>
            </h3>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Turn compliance reporting into an engaging experience. Earn rewards, climb leaderboards, 
              and help keep your city beautiful with our AI-powered detection system.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="neu-card p-3 flex-shrink-0">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">AI Detection</h4>
                  <p className="text-muted-foreground">Real-time billboard recognition with 98% accuracy</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="neu-card p-3 flex-shrink-0">
                  <Trophy className="w-6 h-6 text-success" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Reward System</h4>
                  <p className="text-muted-foreground">Earn badges and coins for verified reports</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="neu-card p-3 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Auto Geolocation</h4>
                  <p className="text-muted-foreground">Automatic location tagging and timestamp</p>
                </div>
              </div>
            </div>

            <Button variant="citizen" size="lg" className="w-full sm:w-auto">
              <Smartphone className="w-5 h-5 mr-2" />
              Try Citizen App
            </Button>
          </div>

          <div className="neu-card-elevated p-8">
            <img 
              src={citizenMockup} 
              alt="Citizen mobile app interface showing gamified reporting" 
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Admin Dashboard Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="neu-card-elevated p-8 order-2 lg:order-1">
            <img 
              src={adminMockup} 
              alt="Administrative dashboard with analytics and heatmaps" 
              className="w-full rounded-2xl shadow-lg"
            />
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-light text-primary-foreground text-sm font-medium">
              <Shield className="w-4 h-4 mr-2" />
              For Administrators
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-foreground">
              Powerful Analytics <span className="text-primary">Dashboard</span>
            </h3>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Comprehensive oversight with real-time heatmaps, violation tracking, and citizen engagement metrics. 
              Make data-driven decisions for city compliance.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="neu-card p-3 flex-shrink-0">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Real-time Analytics</h4>
                  <p className="text-muted-foreground">Live violation tracking and trend analysis</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="neu-card p-3 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-success" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Interactive Heatmaps</h4>
                  <p className="text-muted-foreground">Visualize violation hotspots across the city</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="neu-card p-3 flex-shrink-0">
                  <Shield className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Action Management</h4>
                  <p className="text-muted-foreground">Streamlined workflow for report processing</p>
                </div>
              </div>
            </div>

            <Button variant="admin" size="lg" className="w-full sm:w-auto">
              <Shield className="w-5 h-5 mr-2" />
              Access Dashboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;