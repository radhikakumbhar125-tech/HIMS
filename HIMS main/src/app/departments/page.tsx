"use client";

import { Building2, Users, Bed, Activity, ArrowUpRight, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const depts = [
  { name: "Cardiology", head: "Dr. Alisa Smith", doctors: 12, occupancy: 85, color: "bg-blue-500" },
  { name: "Neurology", head: "Dr. David Miller", doctors: 8, occupancy: 60, color: "bg-purple-500" },
  { name: "Pediatrics", head: "Dr. Linda Brown", doctors: 15, occupancy: 92, color: "bg-teal-500" },
  { name: "Orthopedics", head: "Dr. Robert Wilson", doctors: 10, occupancy: 45, color: "bg-orange-500" },
  { name: "Emergency", head: "Dr. James Bond", doctors: 20, occupancy: 98, color: "bg-red-500" },
  { name: "Gastroenterology", head: "Dr. Sarah Lee", doctors: 6, occupancy: 30, color: "bg-green-500" },
];

export default function DepartmentsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-100 text-orange-700">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">Departments</h2>
            <p className="text-muted-foreground">Manage hospital wings, specialized units, and departmental heads.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-48 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Find department..." className="pl-10 h-10 bg-muted/30 border-none" />
          </div>
          <Button className="bg-primary hover:bg-primary/90 shadow-md">
            <Plus className="mr-2 h-4 w-4" /> Add Department
          </Button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {depts.map((dept) => (
          <Card key={dept.name} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
            <div className={cn("h-1.5 w-full", dept.color)} />
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg font-bold">{dept.name}</CardTitle>
                  <CardDescription className="text-xs font-medium mt-1">Head: {dept.head}</CardDescription>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" /> Doctors
                </div>
                <span className="font-bold">{dept.doctors}</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Bed className="h-4 w-4" /> Bed Occupancy
                  </div>
                  <span className="font-bold">{dept.occupancy}%</span>
                </div>
                <Progress value={dept.occupancy} className="h-2 bg-muted/50" />
              </div>
            </CardContent>
            <CardFooter className="bg-muted/10 border-t border-border/50 py-3 flex justify-between">
              <Button variant="ghost" size="sm" className="text-xs font-bold text-primary uppercase tracking-wider">Schedule</Button>
              <Button variant="ghost" size="sm" className="text-xs font-bold text-secondary uppercase tracking-wider">Reports</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
