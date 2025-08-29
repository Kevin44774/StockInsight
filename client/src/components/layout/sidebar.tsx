import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  Home, 
  TrendingUp, 
  FlaskConical, 
  Archive, 
  UserPlus, 
  Gift, 
  User 
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/portfolio", label: "Portfolios", icon: TrendingUp },
  { href: "/experimentals", label: "Experimentals", icon: FlaskConical },
  { href: "/archives", label: "Stock Archives", icon: Archive },
  { href: "/refer", label: "Refer a friend", icon: UserPlus },
  { href: "/gift", label: "Gift a subscription", icon: Gift },
  { href: "/account", label: "Account", icon: User },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg border-r border-border">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-700 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-br from-orange-400 to-red-500 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline space-x-1">
              <h1 className="font-bold text-xl tracking-tight text-foreground">Capital</h1>
              <span className="font-extrabold text-xl text-blue-600">Mind</span>
            </div>
            <div className="flex items-center space-x-1 -mt-1">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              <p className="text-xs font-semibold text-orange-600 uppercase tracking-wider">premium</p>
            </div>
          </div>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "nav-item flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sky-50 border-r-3 border-sky-500 text-sky-700"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
