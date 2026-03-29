"use client";

import { FileText, Search, Download, Eye, FileUp, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const records = [
  { id: "REC-2023-001", patient: "Sarah Johnson", type: "Prescription", doctor: "Dr. Alisa Smith", date: "2023-11-20", status: "Verified" },
  { id: "REC-2023-002", patient: "Michael Chen", type: "Lab Report", doctor: "Pathology Dept", date: "2023-11-18", status: "Pending" },
  { id: "REC-2023-003", patient: "Emma Wilson", type: "X-Ray", doctor: "Radiology Dept", date: "2023-11-22", status: "Verified" },
  { id: "REC-2023-004", patient: "Robert Taylor", type: "Surgery Notes", doctor: "Dr. James Bond", date: "2023-11-15", status: "Archived" },
];

export default function RecordsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-100 text-purple-700">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">Medical Records</h2>
            <p className="text-muted-foreground">Comprehensive archive of all clinical documentation.</p>
          </div>
        </div>
        <Button className="bg-secondary">
          <FileUp className="mr-2 h-4 w-4" /> Upload Document
        </Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search records by patient or ID..." className="pl-10 bg-muted/30 border-none h-10" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm"><Filter className="mr-2 h-4 w-4" /> Filter By Type</Button>
              <Button variant="outline" size="sm">Last 30 Days</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead>Record ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((rec) => (
                <TableRow key={rec.id} className="hover:bg-accent/30 transition-colors">
                  <TableCell className="font-mono text-xs font-bold text-muted-foreground">{rec.id}</TableCell>
                  <TableCell className="font-medium">{rec.patient}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px] uppercase font-bold text-primary border-primary/20 bg-primary/5">
                      {rec.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{rec.doctor}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{rec.date}</TableCell>
                  <TableCell>
                    <Badge 
                      className={cn(
                        "text-[10px] font-bold uppercase",
                        rec.status === "Verified" ? "bg-green-100 text-green-700" : rec.status === "Pending" ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-700"
                      )}
                    >
                      {rec.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-secondary">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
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