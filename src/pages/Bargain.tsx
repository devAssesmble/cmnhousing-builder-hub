import { useState } from "react";
import { Search, Filter, Clock, CheckCircle2, XCircle, ArrowLeftRight } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { BargainCard } from "@/components/dashboard/BargainCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const bargains = [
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
  {
    id: "B003",
    unitId: "UE-C-1801",
    unitName: "Urban Edge Tower C",
    buyerOffer: 22000000,
    yourCounter: 23500000,
    status: "pending" as const,
    timeLeft: "12 hours",
  },
  {
    id: "B004",
    unitId: "SH-B-302",
    unitName: "Sky Heights Tower B",
    buyerOffer: 9800000,
    yourCounter: 10200000,
    status: "accepted" as const,
  },
  {
    id: "B005",
    unitId: "GV-A-701",
    unitName: "Green Valley Block A",
    buyerOffer: 7200000,
    status: "rejected" as const,
  },
  {
    id: "B006",
    unitId: "UE-D-1502",
    unitName: "Urban Edge Tower D",
    buyerOffer: 18500000,
    yourCounter: 19800000,
    status: "countered" as const,
  },
];

export default function Bargain() {
  const [filter, setFilter] = useState("all");

  const filteredBargains = bargains.filter((bargain) => {
    if (filter === "all") return true;
    return bargain.status === filter;
  });

  const stats = {
    pending: bargains.filter((b) => b.status === "pending").length,
    countered: bargains.filter((b) => b.status === "countered").length,
    accepted: bargains.filter((b) => b.status === "accepted").length,
    rejected: bargains.filter((b) => b.status === "rejected").length,
  };

  return (
    <DashboardLayout title="Smart Bargain" subtitle="Manage buyer negotiations">
      <div className="space-y-6 animate-fade-in">
        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-card">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stats.pending}</p>
                <p className="text-sm text-muted-foreground">Pending Response</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-info/10">
                <ArrowLeftRight className="h-6 w-6 text-info" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stats.countered}</p>
                <p className="text-sm text-muted-foreground">Counter Sent</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stats.accepted}</p>
                <p className="text-sm text-muted-foreground">Deals Closed</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card">
            <CardContent className="flex items-center gap-4 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
                <XCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stats.rejected}</p>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search bargains..." className="pl-9" />
          </div>

          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="countered">Countered</TabsTrigger>
              <TabsTrigger value="accepted">Accepted</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Bargains Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBargains.map((bargain, index) => (
            <BargainCard
              key={bargain.id}
              {...bargain}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
            />
          ))}
        </div>

        {filteredBargains.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <p className="text-lg font-medium text-muted-foreground">
              No bargains found
            </p>
            <p className="text-sm text-muted-foreground">
              Bargain requests from buyers will appear here
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
