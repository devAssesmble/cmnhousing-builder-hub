import { FileText, Download, Eye, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const documents = {
  rera: [
    {
      id: "RERA001",
      name: "Sky Heights RERA Certificate",
      project: "Sky Heights",
      reraId: "P51900000001",
      status: "verified",
      expiryDate: "Dec 2027",
    },
    {
      id: "RERA002",
      name: "Green Valley RERA Certificate",
      project: "Green Valley",
      reraId: "P52100000234",
      status: "verified",
      expiryDate: "Mar 2028",
    },
    {
      id: "RERA003",
      name: "Urban Edge RERA Certificate",
      project: "Urban Edge",
      reraId: "PRM/KA/RERA/1251",
      status: "pending",
      expiryDate: "Pending",
    },
  ],
  approvals: [
    {
      id: "APP001",
      name: "Building Approval - Sky Heights",
      project: "Sky Heights",
      issueDate: "Jan 2024",
      status: "approved",
    },
    {
      id: "APP002",
      name: "Environmental Clearance - Green Valley",
      project: "Green Valley",
      issueDate: "Mar 2024",
      status: "approved",
    },
    {
      id: "APP003",
      name: "Fire NOC - Urban Edge",
      project: "Urban Edge",
      issueDate: "Pending",
      status: "pending",
    },
  ],
  agreements: [
    {
      id: "AGR001",
      name: "Sale Agreement - SH-A-1204",
      buyer: "Rahul Sharma",
      unit: "SH-A-1204",
      status: "signed",
      date: "Jan 15, 2026",
    },
    {
      id: "AGR002",
      name: "Sale Agreement - GV-B-302",
      buyer: "Priya Patel",
      unit: "GV-B-302",
      status: "sent",
      date: "Jan 16, 2026",
    },
    {
      id: "AGR003",
      name: "Sale Agreement - UE-C-1801",
      buyer: "Amit Kumar",
      unit: "UE-C-1801",
      status: "draft",
      date: "Jan 17, 2026",
    },
  ],
};

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "muted" | "info"; icon: typeof CheckCircle2 }> = {
  verified: { label: "Verified", variant: "success", icon: CheckCircle2 },
  approved: { label: "Approved", variant: "success", icon: CheckCircle2 },
  signed: { label: "Signed", variant: "success", icon: CheckCircle2 },
  pending: { label: "Pending", variant: "warning", icon: Clock },
  sent: { label: "Sent", variant: "info", icon: Clock },
  draft: { label: "Draft", variant: "muted", icon: FileText },
};

export default function Documents() {
  return (
    <DashboardLayout title="Documents & Compliance" subtitle="Manage project documentation">
      <div className="space-y-6 animate-fade-in">
        {/* Alert for expiring documents */}
        <Card className="border-warning/20 bg-warning/5 shadow-card">
          <CardContent className="flex items-center gap-4 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/10">
              <AlertTriangle className="h-5 w-5 text-warning" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-card-foreground">
                1 document pending verification
              </p>
              <p className="text-sm text-muted-foreground">
                Urban Edge RERA Certificate is awaiting admin approval
              </p>
            </div>
            <Button variant="warning" size="sm">
              View Details
            </Button>
          </CardContent>
        </Card>

        <Tabs defaultValue="rera">
          <TabsList>
            <TabsTrigger value="rera">RERA Certificates</TabsTrigger>
            <TabsTrigger value="approvals">Approval Letters</TabsTrigger>
            <TabsTrigger value="agreements">Agreements</TabsTrigger>
          </TabsList>

          <TabsContent value="rera" className="mt-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {documents.rera.map((doc, index) => {
                const config = statusConfig[doc.status];
                const StatusIcon = config.icon;

                return (
                  <Card
                    key={doc.id}
                    className="shadow-card animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                            <FileText className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-card-foreground">
                              {doc.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {doc.project}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              RERA ID: {doc.reraId}
                            </p>
                          </div>
                        </div>
                        <Badge variant={config.variant} className="flex items-center gap-1">
                          <StatusIcon className="h-3 w-3" />
                          {config.label}
                        </Badge>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                        <p className="text-sm text-muted-foreground">
                          Expires: {doc.expiryDate}
                        </p>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                            View
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="approvals" className="mt-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {documents.approvals.map((doc, index) => {
                const config = statusConfig[doc.status];
                const StatusIcon = config.icon;

                return (
                  <Card
                    key={doc.id}
                    className="shadow-card animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                            <FileText className="h-6 w-6 text-accent" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-card-foreground">
                              {doc.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {doc.project}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              Issued: {doc.issueDate}
                            </p>
                          </div>
                        </div>
                        <Badge variant={config.variant} className="flex items-center gap-1">
                          <StatusIcon className="h-3 w-3" />
                          {config.label}
                        </Badge>
                      </div>

                      <div className="mt-4 flex items-center justify-end border-t border-border pt-4 gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="agreements" className="mt-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {documents.agreements.map((doc, index) => {
                const config = statusConfig[doc.status];
                const StatusIcon = config.icon;

                return (
                  <Card
                    key={doc.id}
                    className="shadow-card animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10">
                            <FileText className="h-6 w-6 text-success" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-card-foreground">
                              {doc.name}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Buyer: {doc.buyer}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              Unit: {doc.unit} • {doc.date}
                            </p>
                          </div>
                        </div>
                        <Badge variant={config.variant} className="flex items-center gap-1">
                          <StatusIcon className="h-3 w-3" />
                          {config.label}
                        </Badge>
                      </div>

                      <div className="mt-4 flex items-center justify-end border-t border-border pt-4 gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
