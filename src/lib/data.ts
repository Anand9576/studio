import type { ChartConfig } from "@/components/ui/chart";

export const herdSnapshotData = [
  {
    metric: "Total Head Count",
    value: "250",
    status: "Normal",
    trend: null,
  },
  {
    metric: "Critical Attention",
    value: "5",
    status: "Alert",
    trend: "+2 vs yesterday",
    statusColor: "text-red-500",
  },
  {
    metric: "Estrus (In Heat)",
    value: "12",
    status: "Active",
    trend: "Optimal Breeding Window",
    statusColor: "text-blue-500",
  },
  {
    metric: "Avg. Herd Health",
    value: "94%",
    status: "Good",
    trend: "Stable",
    statusColor: "text-green-500",
  },
];

export const criticalAlertsData = [
  {
    priority: "High",
    message: "Cow #452 - Fever Detected (40.1°C). Duration: 2 hours.",
    color: "border-red-500",
  },
  {
    priority: "Medium",
    message: "Cow #103 - Mobility Score Drop (2/5). Possible lameness detected in rear left leg.",
    color: "border-yellow-500",
  },
  {
    priority: "Low",
    message: "Cow #089 - Left Geofence Zone A.",
    color: "border-blue-500",
  },
];

export const herdVitalityData = [
  {
    metric: "Avg Body Temp",
    value: "38.6°C",
    target: "Target: 38.5°C - 39.5°C",
  },
  {
    metric: "Avg Rumination",
    value: "480 mins/day",
    target: "Healthy Range",
  },
  {
    metric: "Conception Rate",
    value: "85%",
    target: "Last 30 Days",
  },
  {
    metric: "Milk Yield (Proj)",
    value: "28.5 L/day",
    target: null,
  },
];

export const iotNetworkData = [
    {
        metric: "Gateway Status",
        value: "Online",
        detail: "LoRaWAN Signal: Strong",
    },
    {
        metric: "Active Smart Tags",
        value: "248 / 250",
        detail: null,
    },
    {
        metric: "Low Battery Alerts",
        value: "3 Tags",
        detail: "< 15% Battery",
    },
    {
        metric: "Last Data Sync",
        value: "12 seconds ago",
        detail: null,
    },
];

export const telemetryData = {
  sensorId: "TAG-452-X",
  accelerometer: "[0.02, 0.98, 0.15] (State: Resting)",
  ambientTemp: "24°C",
  gps: "52.02°N, 8.90°E (Pasture B)",
};

export const thermalChartData = [
  { time: "00:00", temperature: 38.4 },
  { time: "02:00", temperature: 38.3 },
  { time: "04:00", temperature: 38.2 },
  { time: "06:00", temperature: 38.3 },
  { time: "08:00", temperature: 38.5 },
  { time: "10:00", temperature: 38.7 },
  { time: "12:00", temperature: 38.9 },
  { time: "14:00", temperature: 39.2 },
  { time: "16:00", temperature: 40.1 },
  { time: "18:00", temperature: 39.8 },
  { time: "20:00", temperature: 39.1 },
  { time: "22:00", temperature: 38.8 },
];

export const thermalChartConfig = {
  temperature: {
    label: "Temperature (°C)",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig;


export const staffData = [
    {
        name: "Robert Smith",
        role: "Farm Owner",
        status: "Active",
        statusColor: "bg-green-500",
        shift: "Morning (06:00 - 14:00)",
        contact: "+49 151 1234 5678",
        avatar: "👨‍🌾",
    },
    {
        name: "Karla Davis",
        role: "Farm Manager",
        status: "Active",
        statusColor: "bg-green-500",
        shift: "Day (08:00 - 16:00)",
        contact: "Ext 102",
        avatar: "👩‍💼",
    },
    {
        name: "Dr. Steve Wilson",
        role: "Head Veterinarian",
        status: "On-Call",
        statusColor: "bg-blue-500",
        shift: "Emergency Only (24/7)",
        contact: "Ext 911",
        avatar: "👨‍⚕️",
    },
    {
        name: "Sarah Jenkins",
        role: "Senior Herdsman",
        status: "On-Break",
        statusColor: "bg-yellow-500",
        shift: "Evening (14:00 - 22:00)",
        contact: "Ext 104",
        avatar: "👩‍🌾",
    },
    {
        name: "Mike Roberts",
        role: "System Administrator",
        status: "Remote",
        statusColor: "bg-purple-500",
        shift: "Auto-Monitoring",
        contact: "Ext 404",
        avatar: "💻",
    }
]
