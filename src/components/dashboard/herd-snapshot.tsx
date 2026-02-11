import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  AlertTriangle,
  Zap,
  HeartPulse,
} from "lucide-react";
import { herdSnapshotData } from "@/lib/data";

const iconMap = {
  "Total Head Count": Users,
  "Critical Attention": AlertTriangle,
  "Estrus (In Heat)": Zap,
  "Avg. Herd Health": HeartPulse,
};

export default function HerdSnapshot() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {herdSnapshotData.map((item) => {
        const Icon = iconMap[item.metric as keyof typeof iconMap];
        return (
          <Card key={item.metric}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.metric}</CardTitle>
              <Icon className={`h-4 w-4 ${item.statusColor || 'text-muted-foreground'}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              <p className={`text-xs ${item.statusColor || 'text-muted-foreground'}`}>
                {item.trend ? item.trend : item.status}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
