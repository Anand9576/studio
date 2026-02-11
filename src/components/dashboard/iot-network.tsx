import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Signal, Tags, BatteryWarning, Clock } from "lucide-react";
import { iotNetworkData } from "@/lib/data";

const iconMap = {
  "Gateway Status": Signal,
  "Active Smart Tags": Tags,
  "Low Battery Alerts": BatteryWarning,
  "Last Data Sync": Clock,
};

export default function IotNetwork() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {iotNetworkData.map((item) => {
        const Icon = iconMap[item.metric as keyof typeof iconMap];
        return (
          <Card key={item.metric}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.metric}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              {item.detail && (
                <p className="text-xs text-muted-foreground">{item.detail}</p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
