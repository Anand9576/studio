import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/dashboard/header";
import HerdSnapshot from "@/components/dashboard/herd-snapshot";
import CriticalAlerts from "@/components/dashboard/critical-alerts";
import HerdVitality from "@/components/dashboard/herd-vitality";
import IotNetwork from "@/components/dashboard/iot-network";
import TelemetryFeed from "@/components/dashboard/telemetry-feed";
import ThermalAnalysis from "@/components/dashboard/thermal-analysis";
import StaffSummary from "@/components/dashboard/staff-summary";

export default function DashboardPage() {
  const cookieStore = cookies();
  const session = cookieStore.get("session");

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="snapshot">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            <TabsTrigger value="snapshot">Herd Snapshot</TabsTrigger>
            <TabsTrigger value="alerts">Critical Alerts</TabsTrigger>
            <TabsTrigger value="vitality">Herd Vitality</TabsTrigger>
            <TabsTrigger value="iot">IoT Network</TabsTrigger>
            <TabsTrigger value="telemetry">Live Telemetry</TabsTrigger>
            <TabsTrigger value="thermal">Thermal Analysis</TabsTrigger>
            <TabsTrigger value="staff">Staff</TabsTrigger>
          </TabsList>
          <TabsContent value="snapshot">
            <HerdSnapshot />
          </TabsContent>
          <TabsContent value="alerts">
            <CriticalAlerts />
          </TabsContent>
          <TabsContent value="vitality">
            <HerdVitality />
          </TabsContent>
          <TabsContent value="iot">
            <IotNetwork />
          </TabsContent>
          <TabsContent value="telemetry">
            <TelemetryFeed />
          </TabsContent>
          <TabsContent value="thermal">
            <ThermalAnalysis />
          </TabsContent>
          <TabsContent value="staff">
            <StaffSummary />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
