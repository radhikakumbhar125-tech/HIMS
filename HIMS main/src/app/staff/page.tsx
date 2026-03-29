"use client";

import { Users, Search, Mail, Phone, MoreVertical, UserPlus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const staff = [
  { id: "S-001", name: "Dr. Alisa Smith", role: "Cardiologist", dept: "Cardiology", status: "Active", phone: "+1 555-010-1234", email: "a.smith@datagenixai.com" },
  { id: "S-002", name: "Dr. James Bond", role: "Sr. Surgeon", dept: "Emergency", status: "On Leave", phone: "+1 555-010-5678", email: "j.bond@datagenixai.com" },
  { id: "S-003", name: "Nurse Jane Doe", role: "Head Nurse", dept: "Pediatrics", status: "Active", phone: "+1 555-010-9012", email: "j.doe@datagenixai.com" },
  { id: "S-004", name: "Dr. Robert Wilson", role: "Orthopedic", dept: "Orthopedics", status: "Active", phone: "+1 555-010-3456", email: "r.wilson@datagenixai.com" },
];

export default function StaffPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal-100 text-teal-700">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">Staff Directory</h2>
            <p className="text-muted-foreground">A complete list of DatagenixAI medical and administrative personnel.</p>
          </div>
        </div>
        <Button className="bg-primary hover:bg-primary/90 shadow-md">
          <UserPlus className="mr-2 h-4 w-4" /> Add New Staff
        </Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search staff by name or department..." className="pl-10 bg-muted/30 border-none h-10" />
            </div>
            <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filter Role</Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead>Staff Member</TableHead>
                <TableHead>Role & Dept</TableHead>
                <TableHead>Contact Info</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staff.map((member) => (
                <TableRow key={member.id} className="hover:bg-accent/30 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
                        <AvatarImage src={`https://picsum.photos/seed/${member.id}/40`} />
                        <AvatarFallback>{member.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-semibold">{member.name}</span>
                        <span className="text-[10px] font-mono font-bold text-muted-foreground uppercase">{member.id}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{member.role}</span>
                      <span className="text-xs text-muted-foreground">{member.dept}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" /> {member.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Phone className="h-3 w-3" /> {member.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={member.status === "Active" ? "secondary" : "outline"} className={cn(
                      "text-[10px] uppercase font-bold",
                      member.status === "Active" ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-orange-100 text-orange-700 hover:bg-orange-100"
                    )}>
                      {member.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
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
