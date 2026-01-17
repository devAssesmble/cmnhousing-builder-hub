import { useState } from "react";
import { Search, Filter, Plus, Edit, Pause, Play, Eye, MoreVertical } from "lucide-react";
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

const listings = [
  {
    id: "SH-A-1204",
    project: "Sky Heights",
    type: "3BHK",
    size: "1,450 sq.ft",
    price: "₹1.65 Cr",
    status: "available",
    leads: 12,
    views: 234,
  },
  {
    id: "GV-B-505",
    project: "Green Valley",
    type: "2BHK",
    size: "950 sq.ft",
    price: "₹85 L",
    status: "available",
    leads: 8,
    views: 189,
  },
  {
    id: "UE-C-1801",
    project: "Urban Edge",
    type: "4BHK",
    size: "2,200 sq.ft",
    price: "₹2.35 Cr",
    status: "hold",
    leads: 6,
    views: 156,
  },
  {
    id: "SH-B-302",
    project: "Sky Heights",
    type: "2BHK",
    size: "980 sq.ft",
    price: "₹1.02 Cr",
    status: "sold",
    leads: 0,
    views: 0,
  },
  {
    id: "GV-A-701",
    project: "Green Valley",
    type: "3BHK",
    size: "1,320 sq.ft",
    price: "₹1.12 Cr",
    status: "available",
    leads: 15,
    views: 267,
  },
  {
    id: "UE-D-1502",
    project: "Urban Edge",
    type: "3BHK",
    size: "1,580 sq.ft",
    price: "₹1.98 Cr",
    status: "pending",
    leads: 4,
    views: 89,
  },
];

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "muted" | "info" }> = {
  available: { label: "Available", variant: "success" },
  hold: { label: "On Hold", variant: "warning" },
  sold: { label: "Sold", variant: "muted" },
  pending: { label: "Pending Approval", variant: "info" },
};

export default function Listings() {
  const [filter, setFilter] = useState("all");

  const filteredListings = listings.filter((listing) => {
    if (filter === "all") return true;
    return listing.status === filter;
  });

  return (
    <DashboardLayout title="Property Listings" subtitle="Manage your unit inventory">
      <div className="space-y-6 animate-fade-in">
        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search units..." className="pl-9" />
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
                <TabsTrigger value="available">Available</TabsTrigger>
                <TabsTrigger value="hold">On Hold</TabsTrigger>
                <TabsTrigger value="sold">Sold</TabsTrigger>
              </TabsList>
            </Tabs>

            <Button variant="accent">
              <Plus className="h-4 w-4" />
              Add Unit
            </Button>
          </div>
        </div>

        {/* Listings Table */}
        <div className="rounded-xl bg-card shadow-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Unit ID</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>Views</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredListings.map((listing) => {
                const config = statusConfig[listing.status];
                return (
                  <TableRow key={listing.id} className="group">
                    <TableCell className="font-medium text-card-foreground">
                      {listing.id}
                    </TableCell>
                    <TableCell>{listing.project}</TableCell>
                    <TableCell>{listing.type}</TableCell>
                    <TableCell>{listing.size}</TableCell>
                    <TableCell className="font-semibold text-card-foreground">
                      {listing.price}
                    </TableCell>
                    <TableCell>
                      <Badge variant={config.variant}>{config.label}</Badge>
                    </TableCell>
                    <TableCell>{listing.leads}</TableCell>
                    <TableCell>{listing.views}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          {listing.status === "available" ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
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
