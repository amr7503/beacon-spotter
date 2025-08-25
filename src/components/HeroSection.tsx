import { Button } from "@/components/ui/button";
import { Camera, Shield, BarChart3, Award } from "lucide-react";
import heroImage from "@/assets/hero-billboard-detection.jpg";

interface HeroSectionProps {
  onCitizenClick: () => void;
  onAdminClick: () => void;
}

const HeroSection = ({ onCitizenClick, onAdminClick }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 neu-card p-4 float-animation">
        <Camera className="w-8 h-8 text-primary" />
      </div>
      <div className="absolute top-40 right-16 neu-card p-4 float-animation" style={{ animationDelay: '2s' }}>
        <Shield className="w-8 h-8 text-accent" />
      </div>
      <div className="absolute bottom-32 left-20 neu-card p-4 float-animation" style={{ animationDelay: '4s' }}>
        <BarChart3 className="w-8 h-8 text-warning" />
      </div>
      <div className="absolute bottom-20 right-12 neu-card p-4 float-animation" style={{ animationDelay: '1s' }}>
        <Award className="w-8 h-8 text-success" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto slide-up">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-surface/80 backdrop-blur-sm border border-border/50 mb-8">
            <span className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-muted-foreground">AI-Powered Billboard Detection</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent leading-tight">
            Flag Unauthorized
            <br />
            <span className="text-accent">Billboards</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            AI-powered mobile detection meets gamified citizen reporting. 
            <br className="hidden md:block" />
            Keep your city compliant with smart, rewarding technology.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="hero" size="lg" className="w-full sm:w-auto" onClick={onCitizenClick}>
              <Camera className="w-5 h-5 mr-2" />
              Start Reporting
            </Button>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto" onClick={onAdminClick}>
              <Shield className="w-5 h-5 mr-2" />
              Admin Dashboard
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="neu-card p-4 text-center">
              <div className="text-2xl font-bold text-primary mb-1">2.5K+</div>
              <div className="text-sm text-muted-foreground">Reports Filed</div>
            </div>
            <div className="neu-card p-4 text-center">
              <div className="text-2xl font-bold text-accent mb-1">98%</div>
              <div className="text-sm text-muted-foreground">AI Accuracy</div>
            </div>
            <div className="neu-card p-4 text-center">
              <div className="text-2xl font-bold text-success mb-1">450+</div>
              <div className="text-sm text-muted-foreground">Active Citizens</div>
            </div>
            <div className="neu-card p-4 text-center">
              <div className="text-2xl font-bold text-warning mb-1">24H</div>
              <div className="text-sm text-muted-foreground">Avg Response</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;