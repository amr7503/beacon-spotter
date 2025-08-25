import { Button } from "@/components/ui/button";
import { Camera, Shield, ArrowRight } from "lucide-react";

interface CTASectionProps {
  onCitizenClick: () => void;
}

const CTASection = ({ onCitizenClick }: CTASectionProps) => {
  return (
    <section className="py-20 px-6 bg-gradient-hero relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-primary/30 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-accent/30 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-success/30 rounded-full"></div>
      </div>

      <div className="container mx-auto text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary-foreground">
            Ready to Transform
            <br />
            <span className="text-accent">Your City?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join the cities already using AI-powered billboard compliance. 
            Start your free pilot program today.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button variant="hero" size="lg" className="w-full sm:w-auto group" onClick={onCitizenClick}>
              <Camera className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Start Free Pilot
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10">
              <Shield className="w-5 h-5 mr-2" />
              Schedule Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="glass-card p-6 rounded-2xl">
              <div className="text-2xl font-bold text-primary-foreground mb-2">30-Day</div>
              <div className="text-primary-foreground/70">Free Trial</div>
            </div>
            
            <div className="glass-card p-6 rounded-2xl">
              <div className="text-2xl font-bold text-primary-foreground mb-2">24/7</div>
              <div className="text-primary-foreground/70">Support</div>
            </div>
            
            <div className="glass-card p-6 rounded-2xl">
              <div className="text-2xl font-bold text-primary-foreground mb-2">Setup</div>
              <div className="text-primary-foreground/70">In 48 Hours</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;