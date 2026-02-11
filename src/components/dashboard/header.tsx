import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { logout } from "@/app/actions";
import { LogOut } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <Image 
          src="https://storage.googleapis.com/studiopanda-assets/Cattle-Health-360-Logo.png" 
          alt="Cattle Health 360 Logo" 
          width={170} 
          height={40} 
          className="h-10 w-auto"
        />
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
        <form action={logout}>
          <Button variant="outline" size="icon" type="submit">
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Logout</span>
          </Button>
        </form>
      </div>
    </header>
  );
}
