import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Info } from "lucide-react";
import { criticalAlertsData } from "@/lib/data";

const priorityIcons = {
    High: <AlertTriangle className="h-5 w-5 text-red-500" />,
    Medium: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
    Low: <Info className="h-5 w-5 text-blue-500" />,
};

export default function CriticalAlerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Critical Health Alerts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {criticalAlertsData.map((alert, index) => (
          <div key={index} className={`flex items-start gap-4 p-4 rounded-lg border-l-4 ${alert.color}`}>
            {priorityIcons[alert.priority as keyof typeof priorityIcons]}
            <div className="flex-1">
              <p className="font-semibold">{alert.priority} Priority</p>
              <p className="text-sm text-muted-foreground">{alert.message}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
