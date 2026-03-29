"use client";

import { StatsCards } from "@/components/dashboard/stats-cards";
import { OverviewCharts } from "@/components/dashboard/overview-charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plus, Calendar, Clock, UserPlus, Building2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const recentPatients = [
  { id: "1", name: "Sarah Johnson", id_no: "PT-8421", time: "10:30 AM", status: "Waiting", dept: "Pediatrics" },
  { id: "2", name: "Michael Chen", id_no: "PT-8422", time: "10:45 AM", status: "In-Consultation", dept: "Cardiology" },
  { id: "3", name: "Emma Wilson", id_no: "PT-8423", time: "11:00 AM", status: "Finished", dept: "Neurology" },
  { id: "4", name: "Robert Taylor", id_no: "PT-8424", time: "11:15 AM", status: "Waiting", dept: "Orthopedics" },
];

const upcomingAppointments = [
  { id: "1", doctor: "Dr. Alisa Smith", specialty: "Cardiologist", time: "2:00 PM", patient: "John Doe" },
  { id: "2", doctor: "Dr. James Bond", specialty: "General Surgeon", time: "3:30 PM", patient: "Jane Smith" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-primary">Dashboard Overview</h2>
          <p className="text-muted-foreground">Welcome back, Dr. Admin. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Link href="/staff">
            <Button variant="outline" className="h-10 border-teal-200 text-teal-700 hover:bg-teal-50">
              <UserPlus className="mr-2 h-4 w-4" />
              Add Doctor
            </Button>
          </Link>
          <Link href="/departments">
            <Button variant="outline" className="h-10 border-orange-200 text-orange-700 hover:bg-orange-50">
              <Building2 className="mr-2 h-4 w-4" />
              Add Wing
            </Button>
          </Link>
          <Button className="h-10 bg-secondary hover:bg-secondary/90 shadow-lg shadow-secondary/20">
            <Plus className="mr-2 h-4 w-4" />
            Add Patient
          </Button>
        </div>
      </div>

      <StatsCards />

      <OverviewCharts />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div>
              <CardTitle className="text-lg font-bold">OPD Queue Status</CardTitle>
              <CardDescription>Live monitoring of today's patients.</CardDescription>
            </div>
            <Link href="/queue">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPatients.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg border border-transparent hover:border-border hover:bg-accent/30 transition-all group">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
                      <AvatarFallback className="bg-primary/10 text-primary font-medium">{p.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold leading-none">{p.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{p.id_no} • {p.dept}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                        <Clock className="h-3 w-3" /> {p.time}
                      </div>
                    </div>
                    <Badge 
                      variant={p.status === "Waiting" ? "secondary" : p.status === "Finished" ? "outline" : "default"}
                      className={cn(
                        "px-2.5 py-0.5 font-medium",
                        p.status === "Waiting" && "bg-blue-100 text-blue-700 hover:bg-blue-100",
                        p.status === "In-Consultation" && "bg-teal-500 text-white hover:bg-teal-600",
                        p.status === "Finished" && "border-slate-300 text-slate-500"
                      )}
                    >
                      {p.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Upcoming Appointments</CardTitle>
            <CardDescription>Next scheduled consultations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {upcomingAppointments.map((app) => (
              <div key={app.id} className="relative flex items-start gap-4 pb-6 last:pb-0 border-l-2 border-primary/20 ml-2 pl-6">
                <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-primary border-4 border-background shadow-sm" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-primary">{app.time}</p>
                  <p className="text-sm font-medium">{app.doctor}</p>
                  <p className="text-xs text-muted-foreground">{app.specialty}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-[10px] uppercase font-bold text-muted-foreground">Patient</Badge>
                    <span className="text-xs font-medium">{app.patient}</span>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-2 group border-dashed">
              <UserPlus className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              Book Appointment
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
