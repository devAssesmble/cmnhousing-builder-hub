import { useState } from "react";
import { Search, Filter, Download, Phone, Mail, Calendar, MapPin, MoreVertical } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const leads = [
  {
    id: "L001",
    name: "Rahul Sharma",
    email: "rahul.s****@gmail.com",
    phone: "+91 98***45678",
    project: "Sky Heights",
    unit: "3BHK - A-1204",
    status: "new",
    source: "Website",
    date: "Jan 17, 2026",
    location: "Mumbai",
  },
  {
    id: "L002",
    name: "Priya Patel",
    email: "priya.p****@yahoo.com",
    phone: "+91 87***12345",
    project: "Green Valley",
    unit: "2BHK - B-505",
    status: "contacted",
    source: "Facebook Ad",
    date: "Jan 17, 2026",
    location: "Pune",
  },
  {
    id: "L003",
    name: "Amit Kumar",
    email: "amit.k****@gmail.com",
    phone: "+91 99***67890",
    project: "Urban Edge",
    unit: "4BHK - C-1801",
    status: "site_visit",
    source: "Google Ad",
    date: "Jan 16, 2026",
    location: "Bangalore",
  },
  {
    id: "L004",
    name: "Sneha Reddy",
    email: "sneha.r****@gmail.com",
    phone: "+91 95***23456",
    project: "Sky Heights",
    unit: "2BHK - B-302",
    status: "negotiating",
    source: "Referral",
    date: "Jan 15, 2026",
    location: "Mumbai",
  },
  {
    id: "L005",
    name: "Vikram Singh",
    email: "vikram.s****@outlook.com",
    phone: "+91 88***78901",
    project: "Green Valley",
    unit: "3BHK - A-701",
    status: "closed",
    source: "Website",
    date: "Jan 14, 2026",
    location: "Pune",
  },
  {
    id: "L006",
    name: "Anjali Mehta",
    email: "anjali.m****@gmail.com",
    phone: "+91 96***34567",
    project: "Urban Edge",
    unit: "3BHK - D-1502",
    status: "new",
    source: "Instagram",
    date: "Jan 17, 2026",
    location: "Bangalore",
  },
];

const statusConfig: Record<string, { label: string; variant: "info" | "accent" | "warning" | "success" | "muted" }> = {
  new: { label: "New", variant: "info" },
  contacted: { label: "Contacted", variant: "accent" },
  site_visit: { label: "Site Visit", variant: "warning" },
  negotiating: { label: "Negotiating", variant: "accent" },
  closed: { label: "Closed", variant: "success" },
};

export default function Leads() {
  const [filter, setFilter] = useState("all");

  const filteredLeads = leads.filter((lead) => {
    if (filter === "all") return true;
    return lead.status === filter;
  });

  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === "new").length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    siteVisit: leads.filter((l) => l.status === "site_visit").length,
    negotiating: leads.filter((l) => l.status === "negotiating").length,
    closed: leads.filter((l) => l.status === "closed").length,
  };

  return (
    <DashboardLayout title="Lead Management" subtitle="Track and manage your property inquiries">
      <div className="space-y-6 animate-fade-in">
        {/* Stats Bar */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {[
            { label: "Total Leads", value: stats.total, variant: "default" },
            { label: "New", value: stats.new, variant: "info" },
            { label: "Contacted", value: stats.contacted, variant: "accent" },
            { label: "Site Visits", value: stats.siteVisit, variant: "warning" },
            { label: "Negotiating", value: stats.negotiating, variant: "accent" },
            { label: "Closed", value: stats.closed, variant: "success" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-card p-4 shadow-card"
            >
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search leads..." className="pl-9" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                <SelectItem value="sky-heights">Sky Heights</SelectItem>
                <SelectItem value="green-valley">Green Valley</SelectItem>
                <SelectItem value="urban-edge">Urban Edge</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3">
            <Tabs value={filter} onValueChange={setFilter}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="new">New</TabsTrigger>
                <TabsTrigger value="contacted">Contacted</TabsTrigger>
                <TabsTrigger value="site_visit">Site Visit</TabsTrigger>
                <TabsTrigger value="closed">Closed</TabsTrigger>
              </TabsList>
            </Tabs>

            <Button variant="outline">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Leads Table */}
        <div className="rounded-xl bg-card shadow-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Lead</TableHead>
                <TableHead>Project / Unit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => {
                const config = statusConfig[lead.status];
                return (
                  <TableRow key={lead.id} className="group">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                          {lead.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="font-medium text-card-foreground">{lead.name}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{lead.email}</span>
                            <span>•</span>
                            <span>{lead.phone}</span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-card-foreground">{lead.project}</p>
                        <p className="text-sm text-muted-foreground">{lead.unit}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={config.variant}>{config.label}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{lead.source}</TableCell>
                    <TableCell className="text-muted-foreground">{lead.date}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Calendar className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
