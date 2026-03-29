"use client";

import { useState } from "react";
import { 
  Plus, Search, Filter, MoreHorizontal, User, 
  Phone, Mail, Calendar as CalendarIcon, FileText, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const patients = [
  { id: "1", name: "Sarah Johnson", gender: "Female", age: 28, phone: "+1 555-010-2345", email: "sarah.j@example.com", lastVisit: "2023-11-20", blood: "A+", insurance: "BlueCross" },
  { id: "2", name: "Michael Chen", gender: "Male", age: 45, phone: "+1 555-010-8821", email: "m.chen@example.com", lastVisit: "2023-11-18", blood: "O-", insurance: "Aetna" },
  { id: "3", name: "Emma Wilson", gender: "Female", age: 32, phone: "+1 555-010-5544", email: "emma.w@example.com", lastVisit: "2023-11-22", blood: "B+", insurance: "None" },
  { id: "4", name: "Robert Taylor", gender: "Male", age: 62, phone: "+1 555-010-1122", email: "rtaylor@example.com", lastVisit: "2023-11-15", blood: "AB+", insurance: "Medicare" },
  { id: "5", name: "Linda Garcia", gender: "Female", age: 39, phone: "+1 555-010-9900", email: "linda.g@example.com", lastVisit: "2023-11-21", blood: "O+", insurance: "Cigna" },
];

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-primary">Patient Management</h2>
          <p className="text-muted-foreground">Manage patient registrations and records.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
          <Plus className="mr-2 h-4 w-4" />
          Register Patient
        </Button>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or ID..." 
                className="pl-10 bg-muted/30 border-none h-10 ring-offset-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-10">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
              <Button variant="outline" size="sm" className="h-10">
                Export PDF
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Contact Info</TableHead>
                <TableHead>Demographics</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>Insurance</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id} className="hover:bg-accent/30 transition-colors cursor-pointer group">
                  <TableCell className="font-mono text-xs font-bold text-muted-foreground">
                    #{patient.id.padStart(4, '0')}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border-2 border-background shadow-sm">
                        <AvatarFallback className="bg-primary/5 text-primary text-xs font-bold">{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-semibold">{patient.name}</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Blood: {patient.blood}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Phone className="h-3 w-3" /> {patient.phone}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" /> {patient.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm">{patient.age} yrs</span>
                      <span className="text-xs text-muted-foreground">{patient.gender}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon className="h-3 w-3 text-muted-foreground" />
                      {patient.lastVisit}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={patient.insurance === "None" ? "outline" : "secondary"} className="font-medium">
                      {patient.insurance}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10 hover:text-primary">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>Patient Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="gap-2">
                          <User className="h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <FileText className="h-4 w-4" /> Medical Records
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Plus className="h-4 w-4" /> New OPD Token
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive gap-2">
                          Archive Patient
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