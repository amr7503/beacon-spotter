import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Camera, Trophy, MapPin, Clock, CheckCircle, 
  AlertCircle, Star, Gift, ArrowLeft 
} from "lucide-react";
import CameraCapture from "./CameraCapture";

interface CitizenDashboardProps {
  onBack: () => void;
}

const CitizenDashboard = ({ onBack }: CitizenDashboardProps) => {
  const [showCamera, setShowCamera] = useState(false);
  const [reports, setReports] = useState([
    {
      id: 1,
      location: "MG Road, Bangalore",
      status: "verified",
      timestamp: "2 hours ago",
      reward: 50,
      image: "/placeholder.svg"
    },
    {
      id: 2,
      location: "Brigade Road, Bangalore", 
      status: "pending",
      timestamp: "1 day ago",
      reward: 0,
      image: "/placeholder.svg"
    }
  ]);

  const handleCapture = (imageData: string, location?: GeolocationPosition) => {
    const newReport = {
      id: reports.length + 1,
      location: location ? `Lat: ${location.coords.latitude.toFixed(4)}, Lng: ${location.coords.longitude.toFixed(4)}` : "Location unknown",
      status: "pending" as const,
      timestamp: "Just now",
      reward: 0,
      image: imageData
    };
    
    setReports([newReport, ...reports]);
    setShowCamera(false);
  };

  if (showCamera) {
    return (
      <CameraCapture
        onClose={() => setShowCamera(false)}
        onCapture={handleCapture}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-surface/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-2xl font-bold text-foreground">Citizen Reporter</h1>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-accent/20 text-accent">
                <Star className="w-4 h-4 mr-1" />
                Level 3
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="neu-card">
            <CardContent className="p-4 text-center">
              <Trophy className="w-8 h-8 text-warning mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">250</div>
              <div className="text-sm text-muted-foreground">Points</div>
            </CardContent>
          </Card>
          
          <Card className="neu-card">
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-8 h-8 text-success mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">12</div>
              <div className="text-sm text-muted-foreground">Verified</div>
            </CardContent>
          </Card>
          
          <Card className="neu-card">
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">3</div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </CardContent>
          </Card>
          
          <Card className="neu-card">
            <CardContent className="p-4 text-center">
              <Gift className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">₹500</div>
              <div className="text-sm text-muted-foreground">Earned</div>
            </CardContent>
          </Card>
        </div>

        {/* Progress to Next Level */}
        <Card className="neu-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Progress to Level 4</span>
              <Badge variant="outline">75% Complete</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={75} className="mb-2" />
            <p className="text-sm text-muted-foreground">
              25 more points needed to unlock exclusive rewards!
            </p>
          </CardContent>
        </Card>

        {/* Camera Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={() => setShowCamera(true)}
            className="w-20 h-20 rounded-full bg-gradient-primary hover:scale-105 transition-transform shadow-glow"
          >
            <Camera className="w-8 h-8" />
          </Button>
        </div>

        {/* Recent Reports */}
        <Card className="neu-card">
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center space-x-4 p-4 rounded-lg bg-surface/50 border border-border/50">
                <img 
                  src={report.image} 
                  alt="Report" 
                  className="w-16 h-16 rounded-lg object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">{report.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={report.status === 'verified' ? 'default' : 'secondary'}
                        className={report.status === 'verified' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}
                      >
                        {report.status === 'verified' ? (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        ) : (
                          <AlertCircle className="w-3 h-3 mr-1" />
                        )}
                        {report.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{report.timestamp}</span>
                    </div>
                    
                    {report.reward > 0 && (
                      <div className="flex items-center text-success">
                        <Trophy className="w-4 h-4 mr-1" />
                        <span className="text-sm font-medium">+{report.reward}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CitizenDashboard;