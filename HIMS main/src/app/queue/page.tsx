"use client";

import { 
  ClipboardList, Search, Clock, User, 
  CheckCircle2, AlertCircle, PlayCircle, MoreHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const queueData = [
  { id: "T-101", name: "Sarah Johnson", age: 28, dept: "Pediatrics", time: "10:30 AM", status: "Waiting", priority: "Normal" },
  { id: "T-102", name: "Michael Chen", age: 45, dept: "Cardiology", time: "10:45 AM", status: "In-Consultation", priority: "High" },
  { id: "T-103", name: "Emma Wilson", age: 32, dept: "Neurology", time: "11:00 AM", status: "Finished", priority: "Normal" },
  { id: "T-104", name: "Robert Taylor", age: 62, dept: "Orthopedics", time: "11:15 AM", status: "Waiting", priority: "Urgent" },
  { id: "T-105", name: "Linda Garcia", age: 39, dept: "Dermatology", time: "11:30 AM", status: "Waiting", priority: "Normal" },
];

export default function QueuePage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
            <ClipboardList className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">OPD Queue</h2>
            <p className="text-muted-foreground">Live tracking of patient consultations and waiting times.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Refresh Queue</Button>
          <Button className="bg-primary">Generate Token</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="border-none shadow-sm bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <span className="text-blue-700 text-3xl font-bold">12</span>
              <span className="text-blue-600 text-xs font-bold uppercase mt-1">Total Waiting</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-teal-50">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <span className="text-teal-700 text-3xl font-bold">04</span>
              <span className="text-teal-600 text-xs font-bold uppercase mt-1">In Consultation</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <span className="text-orange-700 text-3xl font-bold">18m</span>
              <span className="text-orange-600 text-xs font-bold uppercase mt-1">Avg. Wait Time</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-green-50">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <span className="text-green-700 text-3xl font-bold">42</span>
              <span className="text-green-600 text-xs font-bold uppercase mt-1">Completed Today</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div>
            <CardTitle className="text-lg">Current Queue Status</CardTitle>
            <CardDescription>Live list of patients currently in the OPD.</CardDescription>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search token or name..." className="pl-10 h-9 bg-muted/30 border-none" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead>Token ID</TableHead>
                <TableHead>Patient Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Est. Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queueData.map((item) => (
                <TableRow key={item.id} className="hover:bg-accent/30 transition-colors">
                  <TableCell className="font-mono text-xs font-bold text-primary">{item.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-[10px] bg-primary/5 text-primary font-bold">{item.name[0]}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm">{item.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium">{item.dept}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {item.time}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={item.status === "Finished" ? "outline" : "secondary"}
                      className={cn(
                        "text-[10px] uppercase",
                        item.status === "Waiting" && "bg-blue-100 text-blue-700",
                        item.status === "In-Consultation" && "bg-teal-500 text-white",
                        item.status === "Finished" && "border-slate-300 text-slate-500"
                      )}
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <div className={cn(
                        "h-2 w-2 rounded-full",
                        item.priority === "Urgent" ? "bg-red-500" : item.priority === "High" ? "bg-orange-500" : "bg-blue-400"
                      )} />
                      <span className="text-xs font-medium">{item.priority}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <PlayCircle className="h-4 w-4" /> Call Patient
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <CheckCircle2 className="h-4 w-4" /> Mark Complete
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-destructive">
                          <AlertCircle className="h-4 w-4" /> Cancel Token
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}