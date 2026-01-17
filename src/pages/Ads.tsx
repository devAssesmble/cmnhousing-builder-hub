import { useState } from "react";
import { Plus, Eye, MousePointer, TrendingUp, Calendar, MoreVertical } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const campaigns = [
  {
    id: "AD001",
    name: "Sky Heights Launch",
    project: "Sky Heights",
    type: "Featured Listing",
    status: "active",
    impressions: 12450,
    clicks: 342,
    ctr: 2.75,
    budget: 50000,
    spent: 35000,
    startDate: "Jan 1, 2026",
    endDate: "Jan 31, 2026",
  },
  {
    id: "AD002",
    name: "Green Valley Promo",
    project: "Green Valley",
    type: "Banner Ad",
    status: "active",
    impressions: 8920,
    clicks: 198,
    ctr: 2.22,
    budget: 30000,
    spent: 18500,
    startDate: "Jan 5, 2026",
    endDate: "Feb 5, 2026",
  },
  {
    id: "AD003",
    name: "Urban Edge Premium",
    project: "Urban Edge",
    type: "Homepage Spotlight",
    status: "paused",
    impressions: 5600,
    clicks: 156,
    ctr: 2.79,
    budget: 75000,
    spent: 45000,
    startDate: "Dec 15, 2025",
    endDate: "Jan 15, 2026",
  },
  {
    id: "AD004",
    name: "New Year Sale",
    project: "All Projects",
    type: "Banner Ad",
    status: "completed",
    impressions: 22000,
    clicks: 580,
    ctr: 2.64,
    budget: 40000,
    spent: 40000,
    startDate: "Dec 25, 2025",
    endDate: "Jan 5, 2026",
  },
];

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "muted" }> = {
  active: { label: "Active", variant: "success" },
  paused: { label: "Paused", variant: "warning" },
  completed: { label: "Completed", variant: "muted" },
};

export default function Ads() {
  const [filter, setFilter] = useState("all");

  const filteredCampaigns = campaigns.filter((campaign) => {
    if (filter === "all") return true;
    return campaign.status === filter;
  });

  const totalStats = {
    impressions: campaigns.reduce((acc, c) => acc + c.impressions, 0),
    clicks: campaigns.reduce((acc, c) => acc + c.clicks, 0),
    spent: campaigns.reduce((acc, c) => acc + c.spent, 0),
    avgCtr: (campaigns.reduce((acc, c) => acc + c.ctr, 0) / campaigns.length).toFixed(2),
  };

  return (
    <DashboardLayout title="Ads & Promotions" subtitle="Manage your marketing campaigns">
      <div className="space-y-6 animate-fade-in">
        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Impressions</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {(totalStats.impressions / 1000).toFixed(1)}K
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <MousePointer className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Clicks</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {totalStats.clicks.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <TrendingUp className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg. CTR</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    {totalStats.avgCtr}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                  <Calendar className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="text-2xl font-bold text-card-foreground">
                    ₹{(totalStats.spent / 1000).toFixed(1)}K
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All Campaigns</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="paused">Paused</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
          </Tabs>

          <Button variant="accent">
            <Plus className="h-4 w-4" />
            Create Campaign
          </Button>
        </div>

        {/* Campaigns Grid */}
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredCampaigns.map((campaign, index) => {
            const config = statusConfig[campaign.status];
            const budgetProgress = (campaign.spent / campaign.budget) * 100;

            return (
              <Card
                key={campaign.id}
                className="shadow-card animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{campaign.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {campaign.project} • {campaign.type}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={config.variant}>{config.label}</Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-lg font-bold text-card-foreground">
                        {(campaign.impressions / 1000).toFixed(1)}K
                      </p>
                      <p className="text-xs text-muted-foreground">Impressions</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-card-foreground">
                        {campaign.clicks}
                      </p>
                      <p className="text-xs text-muted-foreground">Clicks</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold text-accent">{campaign.ctr}%</p>
                      <p className="text-xs text-muted-foreground">CTR</p>
                    </div>
                  </div>

                  {/* Budget Progress */}
                  <div className="mt-4">
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Budget Used</span>
                      <span className="font-medium text-card-foreground">
                        ₹{(campaign.spent / 1000).toFixed(1)}K / ₹
                        {(campaign.budget / 1000).toFixed(1)}K
                      </span>
                    </div>
                    <Progress value={budgetProgress} className="h-2" />
                  </div>

                  {/* Dates */}
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{campaign.startDate}</span>
                    <span>→</span>
                    <span>{campaign.endDate}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
