import { useState } from "react";
import { 
  Bell, 
  Phone, 
  MessageSquare, 
  FileCheck, 
  AlertTriangle, 
  CheckCircle2,
  Megaphone,
  Building2,
  Check,
  Trash2
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const notifications = [
  {
    id: "N001",
    type: "lead",
    title: "New lead received",
    description: "Rahul Sharma inquired about Sky Heights 3BHK (A-1204)",
    time: "2 minutes ago",
    read: false,
  },
  {
    id: "N002",
    type: "bargain",
    title: "Bargain response pending",
    description: "Buyer offer of ₹85L for Green Valley B-505 expires in 4 hours",
    time: "1 hour ago",
    read: false,
  },
  {
    id: "N003",
    type: "approval",
    title: "Unit approved",
    description: "Urban Edge C-1801 has been approved by admin and is now live",
    time: "3 hours ago",
    read: false,
  },
  {
    id: "N004",
    type: "ad",
    title: "Ad campaign expiring",
    description: "Sky Heights Launch campaign expires in 2 days. Renew to continue visibility.",
    time: "5 hours ago",
    read: true,
  },
  {
    id: "N005",
    type: "document",
    title: "Document expiry reminder",
    description: "Fire NOC for Green Valley expires next month. Please renew.",
    time: "Yesterday",
    read: true,
  },
  {
    id: "N006",
    type: "success",
    title: "Deal closed successfully",
    description: "Sale agreement for Sky Heights B-302 has been signed by the buyer.",
    time: "Yesterday",
    read: true,
  },
  {
    id: "N007",
    type: "lead",
    title: "Site visit scheduled",
    description: "Amit Kumar has confirmed site visit for Urban Edge on Jan 18 at 11 AM",
    time: "2 days ago",
    read: true,
  },
  {
    id: "N008",
    type: "project",
    title: "Project pending approval",
    description: "Riverside Gardens is awaiting admin approval. Expected review in 24 hours.",
    time: "2 days ago",
    read: true,
  },
];

const iconConfig: Record<string, { icon: typeof Bell; color: string }> = {
  lead: { icon: Phone, color: "text-info bg-info/10" },
  bargain: { icon: MessageSquare, color: "text-accent bg-accent/10" },
  approval: { icon: FileCheck, color: "text-success bg-success/10" },
  ad: { icon: Megaphone, color: "text-warning bg-warning/10" },
  document: { icon: AlertTriangle, color: "text-destructive bg-destructive/10" },
  success: { icon: CheckCircle2, color: "text-success bg-success/10" },
  project: { icon: Building2, color: "text-primary bg-primary/10" },
};

export default function Notifications() {
  const [filter, setFilter] = useState("all");
  const [notificationList, setNotificationList] = useState(notifications);

  const filteredNotifications = notificationList.filter((notification) => {
    if (filter === "all") return true;
    if (filter === "unread") return !notification.read;
    return notification.type === filter;
  });

  const unreadCount = notificationList.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotificationList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <DashboardLayout title="Notifications" subtitle={`${unreadCount} unread notifications`}>
      <div className="space-y-6 animate-fade-in">
        {/* Actions Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">
                Unread
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="lead">Leads</TabsTrigger>
              <TabsTrigger value="bargain">Bargains</TabsTrigger>
            </TabsList>
          </Tabs>

          <Button variant="outline" onClick={markAllAsRead}>
            <Check className="h-4 w-4" />
            Mark All as Read
          </Button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.map((notification, index) => {
            const config = iconConfig[notification.type];
            const Icon = config.icon;

            return (
              <div
                key={notification.id}
                className={cn(
                  "group flex gap-4 rounded-xl bg-card p-4 shadow-card transition-all duration-300 hover:shadow-card-hover animate-slide-up",
                  !notification.read && "border-l-4 border-accent"
                )}
                style={{ animationDelay: `${index * 30}ms` } as React.CSSProperties}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    config.color
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p
                        className={cn(
                          "font-medium text-card-foreground",
                          !notification.read && "font-semibold"
                        )}
                      >
                        {notification.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {notification.description}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {notification.time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredNotifications.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border py-16">
            <Bell className="h-12 w-12 text-muted-foreground/30" />
            <p className="mt-4 text-lg font-medium text-muted-foreground">
              No notifications
            </p>
            <p className="text-sm text-muted-foreground">
              You're all caught up!
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
