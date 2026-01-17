import { Phone, Mail, Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LeadCardProps {
  id: string;
  name: string;
  email: string;
  phone: string;
  property: string;
  status: "new" | "contacted" | "site_visit" | "negotiating" | "closed";
  date: string;
  location: string;
  className?: string;
}

const statusConfig = {
  new: { label: "New", variant: "info" as const },
  contacted: { label: "Contacted", variant: "accent" as const },
  site_visit: { label: "Site Visit", variant: "warning" as const },
  negotiating: { label: "Negotiating", variant: "accent" as const },
  closed: { label: "Closed", variant: "success" as const },
};

export function LeadCard({
  name,
  email,
  phone,
  property,
  status,
  date,
  location,
  className,
}: LeadCardProps) {
  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "group rounded-xl bg-card p-5 shadow-card transition-all duration-300 hover:shadow-card-hover",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              {name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground">{name}</h4>
              <p className="text-sm text-muted-foreground">{property}</p>
            </div>
          </div>
        </div>
        <Badge variant={config.variant}>{config.label}</Badge>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-4 w-4" />
          <span className="truncate">{email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4" />
          <span>{phone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{date}</span>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Button variant="accent" size="sm" className="flex-1">
          <Phone className="h-4 w-4" />
          Call
        </Button>
        <Button variant="outline" size="sm" className="flex-1">
          <Mail className="h-4 w-4" />
          Email
        </Button>
      </div>
    </div>
  );
}
