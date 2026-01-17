import { useState } from "react";
import { Plus, Search, Filter, Grid, List } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const projects = [
  {
    id: "P001",
    name: "Sky Heights",
    location: "Andheri West, Mumbai",
    totalUnits: 120,
    soldUnits: 89,
    availableUnits: 31,
    leads: 45,
    status: "active" as const,
    reraId: "P51900000001",
  },
  {
    id: "P002",
    name: "Green Valley Residency",
    location: "Hinjewadi, Pune",
    totalUnits: 80,
    soldUnits: 52,
    availableUnits: 28,
    leads: 32,
    status: "active" as const,
    reraId: "P52100000234",
  },
  {
    id: "P003",
    name: "Urban Edge Towers",
    location: "Whitefield, Bangalore",
    totalUnits: 200,
    soldUnits: 145,
    availableUnits: 55,
    leads: 78,
    status: "active" as const,
    reraId: "PRM/KA/RERA/1251",
  },
  {
    id: "P004",
    name: "Riverside Gardens",
    location: "Powai, Mumbai",
    totalUnits: 60,
    soldUnits: 0,
    availableUnits: 60,
    leads: 12,
    status: "pending" as const,
    reraId: "P51900000089",
  },
  {
    id: "P005",
    name: "Metro Square",
    location: "Gurgaon, Delhi NCR",
    totalUnits: 150,
    soldUnits: 150,
    availableUnits: 0,
    leads: 0,
    status: "completed" as const,
    reraId: "RC/REP/HARERA/GGM/2019",
  },
  {
    id: "P006",
    name: "Sunrise Apartments",
    location: "Thane, Mumbai",
    totalUnits: 90,
    soldUnits: 34,
    availableUnits: 56,
    leads: 28,
    status: "active" as const,
    reraId: "P51900000156",
  },
];

export default function Projects() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState("all");

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    return project.status === filter;
  });

  return (
    <DashboardLayout
      title="Projects & Inventory"
      subtitle="Manage your real estate projects"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search projects..." className="pl-9" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Tabs value={filter} onValueChange={setFilter}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex rounded-lg border border-border">
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                className="rounded-r-none"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                className="rounded-l-none"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            <Button variant="accent">
              <Plus className="h-4 w-4" />
              Add Project
            </Button>
          </div>
        </div>

        {/* Projects Grid */}
        <div
          className={
            viewMode === "grid"
              ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              : "space-y-4"
          }
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              {...project}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <p className="text-lg font-medium text-muted-foreground">
              No projects found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters or add a new project
            </p>
            <Button variant="accent" className="mt-4">
              <Plus className="h-4 w-4" />
              Add Project
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
