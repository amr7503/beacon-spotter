import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, Users, AlertTriangle, CheckCircle, 
  MapPin, Clock, ArrowLeft, Download, Filter,
  TrendingUp, Shield
} from "lucide-react";

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard = ({ onBack }: AdminDashboardProps) => {
  const [reports] = useState([
    {
      id: 1,
      location: "MG Road, Bangalore",
      reporter: "Citizen #1234",
      status: "pending",
      timestamp: "2 hours ago",
      severity: "high",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      location: "Brigade Road, Bangalore",
      reporter: "Citizen #5678", 
      status: "verified",
      timestamp: "1 day ago",
      severity: "medium",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      location: "Commercial Street, Bangalore",
      reporter: "Citizen #9012",
      status: "actioned",
      timestamp: "3 days ago",
      severity: "low",
      image: "/placeholder.svg"
    }
  ]);

  const handleAction = (reportId: number, action: string) => {
    console.log(`Action ${action} on report ${reportId}`);
  };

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
              <div>
                <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Billboard Compliance Management</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="citizens">Citizens</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="neu-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                      <p className="text-3xl font-bold text-foreground">2,547</p>
                      <p className="text-sm text-success flex items-center mt-1">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        +12% from last month
                      </p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="neu-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Pending Review</p>
                      <p className="text-3xl font-bold text-foreground">23</p>
                      <p className="text-sm text-warning">Requires attention</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-warning" />
                  </div>
                </CardContent>
              </Card>

              <Card className="neu-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Actioned Today</p>
                      <p className="text-3xl font-bold text-foreground">47</p>
                      <p className="text-sm text-success">94% response rate</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-success" />
                  </div>
                </CardContent>
              </Card>

              <Card className="neu-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Citizens</p>
                      <p className="text-3xl font-bold text-foreground">1,234</p>
                      <p className="text-sm text-primary">+8% this week</p>
                    </div>
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="neu-card">
              <CardHeader>
                <CardTitle>Recent Reports Requiring Action</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reports.filter(r => r.status === 'pending').map((report) => (
                    <div key={report.id} className="flex items-center space-x-4 p-4 rounded-lg bg-surface/50 border border-border/50">
                      <img 
                        src={report.image} 
                        alt="Report" 
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium text-foreground">{report.location}</span>
                          <Badge 
                            variant="outline"
                            className={
                              report.severity === 'high' ? 'border-red-500 text-red-600' :
                              report.severity === 'medium' ? 'border-yellow-500 text-yellow-600' :
                              'border-blue-500 text-blue-600'
                            }
                          >
                            {report.severity} priority
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">
                            By {report.reporter} • {report.timestamp}
                          </div>
                          
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleAction(report.id, 'verify')}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Verify
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleAction(report.id, 'action')}
                            >
                              <Shield className="w-4 h-4 mr-1" />
                              Take Action
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card className="neu-card">
              <CardHeader>
                <CardTitle>All Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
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
                          <span className="font-medium text-foreground">{report.location}</span>
                          <Badge 
                            variant={
                              report.status === 'verified' ? 'default' :
                              report.status === 'actioned' ? 'secondary' :
                              'outline'
                            }
                            className={
                              report.status === 'verified' ? 'bg-success/20 text-success' :
                              report.status === 'actioned' ? 'bg-primary/20 text-primary' :
                              'bg-warning/20 text-warning'
                            }
                          >
                            {report.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">
                            By {report.reporter} • {report.timestamp}
                          </div>
                          
                          {report.status === 'pending' && (
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleAction(report.id, 'verify')}
                              >
                                Verify
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleAction(report.id, 'action')}
                              >
                                Action
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="neu-card">
                <CardHeader>
                  <CardTitle>Report Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <BarChart3 className="w-16 h-16 mb-4" />
                    <p>Chart visualization would go here</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="neu-card">
                <CardHeader>
                  <CardTitle>Geographic Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <MapPin className="w-16 h-16 mb-4" />
                    <p>Map visualization would go here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="citizens" className="space-y-6">
            <Card className="neu-card">
              <CardHeader>
                <CardTitle>Top Contributors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: "#1234", reports: 45, points: 1250, level: "Gold" },
                    { id: "#5678", reports: 32, points: 890, level: "Silver" },
                    { id: "#9012", reports: 28, points: 720, level: "Silver" }
                  ].map((citizen, index) => (
                    <div key={citizen.id} className="flex items-center justify-between p-4 rounded-lg bg-surface/50 border border-border/50">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                          #{index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Citizen {citizen.id}</p>
                          <p className="text-sm text-muted-foreground">{citizen.reports} reports • {citizen.points} points</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-warning/20 text-warning">
                        {citizen.level}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;