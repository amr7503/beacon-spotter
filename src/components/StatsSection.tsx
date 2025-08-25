import { TrendingUp, Users, MapPin, Award } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: "2,547",
      label: "Reports Processed",
      change: "+23% this month",
      color: "text-primary"
    },
    {
      icon: Users,
      value: "450+",
      label: "Active Citizens",
      change: "+15% this week",
      color: "text-accent"
    },
    {
      icon: MapPin,
      value: "98%",
      label: "Detection Accuracy",
      change: "AI Powered",
      color: "text-success"
    },
    {
      icon: Award,
      value: "24H",
      label: "Avg Response Time",
      change: "Fast Resolution",
      color: "text-warning"
    }
  ];

  return (
    <section className="py-20 px-6 bg-surface/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Impact by the <span className="text-primary">Numbers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from cities using our AI-powered billboard compliance system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="neu-card-elevated p-8 text-center group hover:scale-105 transition-transform duration-300">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-${stat.color.split('-')[1]}/20 to-${stat.color.split('-')[1]}/5 mb-6 group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              
              <div className="text-4xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              
              <div className="text-lg font-medium text-muted-foreground mb-2">
                {stat.label}
              </div>
              
              <div className={`text-sm font-medium ${stat.color} opacity-75`}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Metrics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="neu-card p-6 text-center">
            <div className="text-2xl font-bold text-accent mb-2">15+</div>
            <div className="text-muted-foreground">Cities Deployed</div>
          </div>
          
          <div className="neu-card p-6 text-center">
            <div className="text-2xl font-bold text-success mb-2">₹2.3M</div>
            <div className="text-muted-foreground">Revenue Recovered</div>
          </div>
          
          <div className="neu-card p-6 text-center">
            <div className="text-2xl font-bold text-warning mb-2">94%</div>
            <div className="text-muted-foreground">Citizen Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;