import { BarChart3, Layout, Database, Download } from "lucide-react";

interface BottomNavProps {
  activeTab: "dashboard" | "widgets" | "data" | "export";
  onTabChange: (tab: "dashboard" | "widgets" | "data" | "export") => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: "dashboard" as const, label: "Dashboard", icon: Layout },
    { id: "widgets" as const, label: "Widgets", icon: BarChart3 },
    { id: "data" as const, label: "Data", icon: Database },
    { id: "export" as const, label: "Export", icon: Download },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t bg-background">
      <div className="grid grid-cols-4 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 hover-elevate active-elevate-2 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid={`nav-tab-${tab.id}`}
            >
              <Icon className={`w-6 h-6 ${isActive ? "fill-primary/20" : ""}`} />
              <span className={`text-xs ${isActive ? "font-semibold" : "font-medium"}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
