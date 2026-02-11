import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, BarChart, Percent, Droplets } from "lucide-react";
import { herdVitalityData } from "@/lib/data";

const iconMap = {
  "Avg Body Temp": Thermometer,
  "Avg Rumination": BarChart,
  "Conception Rate": Percent,
  "Milk Yield (Proj)": Droplets,
};

export default function HerdVitality() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {herdVitalityData.map((item) => {
        const Icon = iconMap[item.metric as keyof typeof iconMap];
        return (
          <Card key={item.metric}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.metric}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              {item.target && (
                <p className="text-xs text-muted-foreground">{item.target}</p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
