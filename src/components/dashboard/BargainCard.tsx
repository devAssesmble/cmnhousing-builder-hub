import { ArrowLeftRight, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface BargainCardProps {
  id: string;
  unitId: string;
  unitName: string;
  buyerOffer: number;
  yourCounter?: number;
  status: "pending" | "countered" | "accepted" | "rejected";
  timeLeft?: string;
  className?: string;
  style?: CSSProperties;
}

const statusConfig = {
  pending: { label: "Awaiting Response", variant: "warning" as const, icon: Clock },
  countered: { label: "Counter Sent", variant: "info" as const, icon: ArrowLeftRight },
  accepted: { label: "Accepted", variant: "success" as const, icon: CheckCircle2 },
  rejected: { label: "Rejected", variant: "destructive" as const, icon: XCircle },
};

function formatCurrency(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${amount.toLocaleString()}`;
}

export function BargainCard({
  id,
  unitId,
  unitName,
  buyerOffer,
  yourCounter,
  status,
  timeLeft,
  className,
}: BargainCardProps) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div
      className={cn(
        "group rounded-xl bg-card p-5 shadow-card transition-all duration-300 hover:shadow-card-hover",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Deal #{id}</p>
          <h4 className="mt-1 font-semibold text-card-foreground">{unitName}</h4>
          <p className="text-sm text-muted-foreground">Unit {unitId}</p>
        </div>
        <Badge variant={config.variant} className="flex items-center gap-1">
          <StatusIcon className="h-3 w-3" />
          {config.label}
        </Badge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">Buyer Offer</p>
          <p className="text-lg font-bold text-card-foreground">
            {formatCurrency(buyerOffer)}
          </p>
        </div>
        {yourCounter && (
          <div className="rounded-lg bg-accent/10 p-3">
            <p className="text-xs text-muted-foreground">Your Counter</p>
            <p className="text-lg font-bold text-accent">
              {formatCurrency(yourCounter)}
            </p>
          </div>
        )}
      </div>

      {timeLeft && status === "pending" && (
        <div className="mt-3 flex items-center gap-2 text-sm text-warning">
          <Clock className="h-4 w-4" />
          <span>Expires in {timeLeft}</span>
        </div>
      )}

      {status === "pending" && (
        <div className="mt-4 flex gap-2">
          <Button variant="success" size="sm" className="flex-1">
            Accept
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            Counter
          </Button>
          <Button variant="ghost" size="sm">
            Reject
          </Button>
        </div>
      )}
    </div>
  );
}
