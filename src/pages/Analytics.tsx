import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp, TrendingDown, Users, Eye, Percent, IndianRupee } from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const leadsData = [
  { month: "Aug", leads: 45 },
  { month: "Sep", leads: 52 },
  { month: "Oct", leads: 61 },
  { month: "Nov", leads: 58 },
  { month: "Dec", leads: 72 },
  { month: "Jan", leads: 84 },
];

const conversionData = [
  { month: "Aug", inquiries: 45, siteVisits: 28, closed: 12 },
  { month: "Sep", inquiries: 52, siteVisits: 34, closed: 15 },
  { month: "Oct", inquiries: 61, siteVisits: 42, closed: 18 },
  { month: "Nov", inquiries: 58, siteVisits: 38, closed: 14 },
  { month: "Dec", inquiries: 72, siteVisits: 48, closed: 22 },
  { month: "Jan", inquiries: 84, siteVisits: 56, closed: 28 },
];

const projectPerformance = [
  { name: "Sky Heights", leads: 45, conversion: 32 },
  { name: "Green Valley", leads: 32, conversion: 28 },
  { name: "Urban Edge", leads: 78, conversion: 24 },
  { name: "Sunrise Apts", leads: 28, conversion: 18 },
];

const cityDemand = [
  { name: "Mumbai", value: 42, color: "hsl(173, 58%, 39%)" },
  { name: "Bangalore", value: 28, color: "hsl(222, 47%, 35%)" },
  { name: "Pune", value: 18, color: "hsl(38, 92%, 50%)" },
  { name: "Delhi NCR", value: 12, color: "hsl(142, 71%, 45%)" },
];

const bargainStats = [
  { name: "Accepted", value: 65, color: "hsl(142, 71%, 45%)" },
  { name: "Rejected", value: 20, color: "hsl(0, 72%, 51%)" },
  { name: "Pending", value: 15, color: "hsl(38, 92%, 50%)" },
];

export default function Analytics() {
  return (
    <DashboardLayout title="Analytics & Reports" subtitle="Track your performance metrics">
      <div className="space-y-6 animate-fade-in">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <Tabs defaultValue="30d">
            <TabsList>
              <TabsTrigger value="7d">7 Days</TabsTrigger>
              <TabsTrigger value="30d">30 Days</TabsTrigger>
              <TabsTrigger value="90d">90 Days</TabsTrigger>
              <TabsTrigger value="1y">1 Year</TabsTrigger>
            </TabsList>
          </Tabs>

          <Button variant="outline">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>

        {/* KPI Summary */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Leads</p>
                  <p className="text-3xl font-bold text-card-foreground">372</p>
                  <div className="flex items-center gap-1 text-sm text-success">
                    <TrendingUp className="h-4 w-4" />
                    <span>+16.7%</span>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <Users className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Views</p>
                  <p className="text-3xl font-bold text-card-foreground">12.4K</p>
                  <div className="flex items-center gap-1 text-sm text-success">
                    <TrendingUp className="h-4 w-4" />
                    <span>+24.3%</span>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Conversion Rate</p>
                  <p className="text-3xl font-bold text-card-foreground">28.4%</p>
                  <div className="flex items-center gap-1 text-sm text-destructive">
                    <TrendingDown className="h-4 w-4" />
                    <span>-2.1%</span>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                  <Percent className="h-6 w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Revenue (Ads)</p>
                  <p className="text-3xl font-bold text-card-foreground">₹2.4L</p>
                  <div className="flex items-center gap-1 text-sm text-success">
                    <TrendingUp className="h-4 w-4" />
                    <span>+8.5%</span>
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                  <IndianRupee className="h-6 w-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Lead Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={leadsData}>
                  <defs>
                    <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(173, 58%, 39%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(173, 58%, 39%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                  <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" />
                  <YAxis stroke="hsl(215, 16%, 47%)" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="hsl(173, 58%, 39%)"
                    fillOpacity={1}
                    fill="url(#leadGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Conversion Funnel</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                  <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" />
                  <YAxis stroke="hsl(215, 16%, 47%)" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="inquiries" fill="hsl(222, 47%, 35%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="siteVisits" fill="hsl(173, 58%, 39%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="closed" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Project Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={projectPerformance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                  <XAxis type="number" stroke="hsl(215, 16%, 47%)" />
                  <YAxis dataKey="name" type="category" stroke="hsl(215, 16%, 47%)" width={80} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="leads" fill="hsl(222, 47%, 35%)" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="conversion" fill="hsl(173, 58%, 39%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>City-wise Demand</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={cityDemand}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {cityDemand.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Bargain Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={bargainStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {bargainStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
