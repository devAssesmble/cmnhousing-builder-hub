import { 
  Phone, 
  MessageSquare, 
  FileCheck, 
  AlertCircle, 
  CheckCircle2,
  Clock,
  Building2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  type: "lead" | "bargain" | "approval" | "alert" | "success" | "project";
  title: string;
  description: string;
  time: string;
}

interface ActivityFeedProps {
  activities: Activity[];
  className?: string;
}

const iconConfig = {
  lead: { icon: Phone, color: "text-info bg-info/10" },
  bargain: { icon: MessageSquare, color: "text-accent bg-accent/10" },
  approval: { icon: FileCheck, color: "text-warning bg-warning/10" },
  alert: { icon: AlertCircle, color: "text-destructive bg-destructive/10" },
  success: { icon: CheckCircle2, color: "text-success bg-success/10" },
  project: { icon: Building2, color: "text-primary bg-primary/10" },
};

export function ActivityFeed({ activities, className }: ActivityFeedProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {activities.map((activity, index) => {
        const config = iconConfig[activity.type];
        const Icon = config.icon;

        return (
          <div
            key={activity.id}
            className="group flex gap-4 animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-110",
                config.color
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="font-medium text-card-foreground leading-tight">
                {activity.title}
              </p>
              <p className="text-sm text-muted-foreground">
                {activity.description}
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {activity.time}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
