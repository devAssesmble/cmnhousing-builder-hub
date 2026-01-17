import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface KPICardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: "increase" | "decrease" | "neutral";
  };
  icon: LucideIcon;
  style?: CSSProperties;
  variant?: "default" | "accent" | "success" | "warning";
  className?: string;
}

export function KPICard({
  title,
  value,
  change,
  icon: Icon,
  variant = "default",
  className,
}: KPICardProps) {
  const iconVariants = {
    default: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight text-card-foreground">
            {value}
          </p>
          {change && (
            <div className="flex items-center gap-1">
              <span
                className={cn(
                  "text-sm font-medium",
                  change.type === "increase" && "text-success",
                  change.type === "decrease" && "text-destructive",
                  change.type === "neutral" && "text-muted-foreground"
                )}
              >
                {change.type === "increase" && "+"}
                {change.type === "decrease" && "-"}
                {change.value}%
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110",
            iconVariants[variant]
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div
        className={cn(
          "absolute -bottom-1 -right-1 h-24 w-24 rounded-full opacity-5 blur-2xl transition-opacity duration-300 group-hover:opacity-10",
          variant === "default" && "bg-primary",
          variant === "accent" && "bg-accent",
          variant === "success" && "bg-success",
          variant === "warning" && "bg-warning"
        )}
      />
    </div>
  );
}
