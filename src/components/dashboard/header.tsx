import { Badge } from "@/components/ui/badge";

const CowIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        {...props}
    >
        <path d="M18.8 6.2a2.4 2.4 0 0 0-3.2-1.2L12 6.5 8.2 5a2.4 2.4 0 0 0-3.2 1.2c-1.3 3.3-1 7.8.2 10.8a5.2 5.2 0 0 0 3.2 2.8c.8.3 1.8.3 2.6 0a5.2 5.2 0 0 0 3.2-2.8c1.3-3 1.5-7.5.2-10.8z"></path>
        <path d="M5 10c1-1.5 2.5-3 4-3s3 1.5 4 3"></path>
        <path d="M6 15s-1 1-2 2"></path>
        <path d="M18 15s1 1 2 2"></path>
    </svg>
);


export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <CowIcon className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold text-foreground">Cattle Health 360</h1>
      </div>
      <div className="flex-1"></div>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          System Online
        </div>
        <div>Lemgo, Germany</div>
        <Badge variant="outline">Admin (Farm Manager)</Badge>
      </div>
    </header>
  );
}
