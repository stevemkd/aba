import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
}

export function KpiCard({ title, value, change, changeType = "neutral", icon: Icon }: KpiCardProps) {
  const changeColor = {
    positive: "text-success",
    negative: "text-destructive",
    neutral: "text-muted-foreground",
  }[changeType];

  return (
    <div className="kpi-card">
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">{title}</span>
        <Icon className="h-4 w-4 text-primary/60" />
      </div>
      <div className="text-xl font-bold text-foreground leading-tight">{value}</div>
      {change && <span className={`text-[11px] ${changeColor}`}>{change}</span>}
    </div>
  );
}
