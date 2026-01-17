import {
  Building2,
  Home,
  Phone,
  Handshake,
  CheckCircle2,
  Megaphone,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { KPICard } from "@/components/dashboard/KPICard";
import { LeadCard } from "@/components/dashboard/LeadCard";
import { BargainCard } from "@/components/dashboard/BargainCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const kpiData = [
  {
    title: "Active Projects",
    value: 8,
    change: { value: 12, type: "increase" as const },
    icon: Building2,
    variant: "default" as const,
  },
  {
    title: "Total Units Listed",
    value: 342,
    change: { value: 8, type: "increase" as const },
    icon: Home,
    variant: "accent" as const,
  },
  {
    title: "New Leads (Today)",
    value: 24,
    change: { value: 15, type: "increase" as const },
    icon: Phone,
    variant: "success" as const,
  },
  {
    title: "Active Bargain Deals",
    value: 12,
    change: { value: 5, type: "decrease" as const },
    icon: Handshake,
    variant: "warning" as const,
  },
  {
    title: "Units Sold",
    value: 156,
    change: { value: 23, type: "increase" as const },
    icon: CheckCircle2,
    variant: "success" as const,
  },
  {
    title: "Ads Running",
    value: 5,
    change: { value: 0, type: "neutral" as const },
    icon: Megaphone,
    variant: "accent" as const,
  },
];

const recentLeads = [
  {
    id: "L001",
    name: "Rahul Sharma",
    email: "rahul.s****@gmail.com",
    phone: "+91 98***45678",
    property: "Sky Heights - 3BHK",
    status: "new" as const,
    date: "Today, 2:30 PM",
    location: "Mumbai, Maharashtra",
  },
  {
    id: "L002",
    name: "Priya Patel",
    email: "priya.p****@yahoo.com",
    phone: "+91 87***12345",
    property: "Green Valley - 2BHK",
    status: "contacted" as const,
    date: "Today, 11:15 AM",
    location: "Pune, Maharashtra",
  },
  {
    id: "L003",
    name: "Amit Kumar",
    email: "amit.k****@gmail.com",
    phone: "+91 99***67890",
    property: "Urban Edge - 4BHK",
    status: "site_visit" as const,
    date: "Yesterday, 4:00 PM",
    location: "Bangalore, Karnataka",
  },
];

const activeBargains = [
  {
    id: "B001",
    unitId: "SH-A-1204",
    unitName: "Sky Heights Tower A",
    buyerOffer: 15500000,
    yourCounter: 16200000,
    status: "countered" as const,
  },
  {
    id: "B002",
    unitId: "GV-B-505",
    unitName: "Green Valley Block B",
    buyerOffer: 8500000,
    status: "pending" as const,
    timeLeft: "4 hours",
  },
];

const activities = [
  {
    id: "1",
    type: "lead" as const,
    title: "New lead received",
    description: "Rahul Sharma inquired about Sky Heights 3BHK",
    time: "2 minutes ago",
  },
  {
    id: "2",
    type: "bargain" as const,
    title: "Counter offer sent",
    description: "You countered ₹1.62 Cr for Sky Heights A-1204",
    time: "1 hour ago",
  },
  {
    id: "3",
    type: "success" as const,
    title: "Unit sold!",
    description: "Green Valley B-302 marked as sold",
    time: "3 hours ago",
  },
  {
    id: "4",
    type: "approval" as const,
    title: "Pending approval",
    description: "Urban Edge Phase 2 awaiting admin review",
    time: "5 hours ago",
  },
  {
    id: "5",
    type: "alert" as const,
    title: "Ad campaign expiring",
    description: "Featured listing for Sky Heights expires in 2 days",
    time: "Yesterday",
  },
];

const hotUnits = [
  { unit: "Sky Heights A-1204", views: 234, inquiries: 12 },
  { unit: "Green Valley B-505", views: 189, inquiries: 8 },
  { unit: "Urban Edge C-1801", views: 156, inquiries: 6 },
];

export default function Overview() {
  return (
    <DashboardLayout title="Dashboard Overview" subtitle="Welcome back, Skyline Builders">
      <div className="space-y-6 animate-fade-in">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {kpiData.map((kpi, index) => (
            <KPICard
              key={kpi.title}
              {...kpi}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Leads */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Recent Leads</h2>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {recentLeads.map((lead) => (
                <LeadCard key={lead.id} {...lead} />
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityFeed activities={activities} />
            </CardContent>
          </Card>
        </div>

        {/* Second Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Active Bargains */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Active Bargain Deals</h2>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {activeBargains.map((bargain) => (
                <BargainCard key={bargain.id} {...bargain} />
              ))}
            </div>
          </div>

          {/* Hot Units */}
          <Card className="shadow-card">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-destructive" />
                <CardTitle className="text-base">Hot Units</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {hotUnits.map((unit, index) => (
                  <div
                    key={unit.unit}
                    className="flex items-center justify-between rounded-lg bg-muted/50 p-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-card-foreground">
                        {unit.unit}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {unit.views} views • {unit.inquiries} inquiries
                      </p>
                    </div>
                    <Badge variant={index === 0 ? "destructive" : "warning"}>
                      #{index + 1}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Section */}
        <Card className="border-warning/20 bg-warning/5 shadow-card">
          <CardContent className="flex items-center gap-4 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/10">
              <AlertTriangle className="h-5 w-5 text-warning" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-card-foreground">
                2 projects pending approval
              </p>
              <p className="text-sm text-muted-foreground">
                Urban Edge Phase 2 and Riverside Gardens are awaiting admin review
              </p>
            </div>
            <Button variant="warning" size="sm">
              View Details
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
