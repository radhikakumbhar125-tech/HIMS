"use client";

import { Users, UserCheck, Bed, TrendingUp, Activity, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  {
    title: "Total Patients",
    value: "1,284",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    title: "OPD Consultations",
    value: "452",
    change: "+4.3%",
    trend: "up",
    icon: UserCheck,
    color: "text-teal-600",
    bg: "bg-teal-50"
  },
  {
    title: "Bed Occupancy",
    value: "82%",
    change: "-2.1%",
    trend: "down",
    icon: Bed,
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  {
    title: "Revenue",
    value: "₹42,500",
    change: "+18.2%",
    trend: "up",
    icon: CreditCard,
    color: "text-green-600",
    bg: "bg-green-50"
  }
];

export function StatsCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-none shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={cn("p-2 rounded-lg", stat.bg)}>
              <stat.icon className={cn("h-5 w-5", stat.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className={cn(
                "font-medium mr-1",
                stat.trend === "up" ? "text-green-600" : "text-red-600"
              )}>
                {stat.change}
              </span>
              from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}