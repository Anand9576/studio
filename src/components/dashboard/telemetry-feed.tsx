import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Move3d, Thermometer, MapPin } from "lucide-react";
import { telemetryData } from "@/lib/data";

export default function TelemetryFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Telemetry Feed (Sensor ID: {telemetryData.sensorId})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Move3d className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="font-medium">Accelerometer (X,Y,Z)</p>
            <p className="text-sm text-muted-foreground">{telemetryData.accelerometer}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Thermometer className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="font-medium">Ambient Temp</p>
            <p className="text-sm text-muted-foreground">{telemetryData.ambientTemp}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="font-medium">GPS Coordinates</p>
            <p className="text-sm text-muted-foreground">{telemetryData.gps}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
