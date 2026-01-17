import { Building2, MapPin, Users, TrendingUp, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface ProjectCardProps {
  id: string;
  name: string;
  location: string;
  totalUnits: number;
  soldUnits: number;
  availableUnits: number;
  leads: number;
  status: "active" | "pending" | "completed";
  reraId: string;
  image?: string;
  className?: string;
  style?: CSSProperties;
}

const statusConfig = {
  active: { label: "Active", variant: "success" as const },
  pending: { label: "Pending Approval", variant: "warning" as const },
  completed: { label: "Completed", variant: "muted" as const },
};

export function ProjectCard({
  name,
  location,
  totalUnits,
  soldUnits,
  availableUnits,
  leads,
  status,
  reraId,
  image,
  className,
}: ProjectCardProps) {
  const config = statusConfig[status];
  const soldPercentage = Math.round((soldUnits / totalUnits) * 100);

  return (
    <div
      className={cn(
        "group overflow-hidden rounded-xl bg-card shadow-card transition-all duration-300 hover:shadow-card-hover",
        className
      )}
    >
      {/* Image Header */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Building2 className="h-16 w-16 text-primary/30" />
          </div>
        )}
        <div className="absolute right-3 top-3">
          <Badge variant={config.variant}>{config.label}</Badge>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-card/90 to-transparent p-4">
          <h3 className="text-lg font-bold text-card-foreground">{name}</h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {location}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-card-foreground">{totalUnits}</p>
            <p className="text-xs text-muted-foreground">Total Units</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-success">{soldUnits}</p>
            <p className="text-xs text-muted-foreground">Sold</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-accent">{availableUnits}</p>
            <p className="text-xs text-muted-foreground">Available</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Sales Progress</span>
            <span className="font-medium text-success">{soldPercentage}%</span>
          </div>
          <Progress value={soldPercentage} className="h-2" />
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{leads} leads</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-success" />
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>

        {/* RERA ID */}
        <p className="mt-2 text-xs text-muted-foreground">RERA: {reraId}</p>
      </div>
    </div>
  );
}
