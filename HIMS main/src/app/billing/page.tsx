"use client";

import { useState } from "react";
import { 
  CreditCard, Printer, Download, Plus, Search, 
  Calendar, CheckCircle, Clock, AlertCircle, FileText
} from "lucide-react";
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
import { cn } from "@/lib/utils";

const invoices = [
  { id: "INV-1001", patient: "Sarah Johnson", date: "2023-11-20", amount: 450.00, status: "Paid", method: "Credit Card" },
  { id: "INV-1002", patient: "Michael Chen", date: "2023-11-18", amount: 1250.00, status: "Partial", method: "Insurance" },
  { id: "INV-1003", patient: "Emma Wilson", date: "2023-11-22", amount: 120.00, status: "Unpaid", method: "Cash" },
  { id: "INV-1004", patient: "Robert Taylor", date: "2023-11-15", amount: 2840.50, status: "Paid", method: "Bank Transfer" },
];

export default function BillingPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-green-100 text-green-700">
            <CreditCard className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">Finance & Billing</h2>
            <p className="text-muted-foreground">Invoices, payments, and financial records.</p>
          </div>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" /> New Invoice
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-none shadow-sm bg-blue-600 text-white">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-1">
              <span className="text-blue-100 text-sm font-medium uppercase tracking-wider">Monthly Revenue</span>
              <span className="text-3xl font-bold">₹1,24,500.00</span>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-blue-100">
                <CheckCircle className="h-4 w-4" /> +15.2% from last month
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-orange-500 text-white">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-1">
              <span className="text-orange-100 text-sm font-medium uppercase tracking-wider">Pending Receivables</span>
              <span className="text-3xl font-bold">₹12,840.20</span>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-orange-100">
                <Clock className="h-4 w-4" /> 24 invoices outstanding
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white border border-border">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-1">
              <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">Claims Processing</span>
              <span className="text-3xl font-bold text-primary">82</span>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <AlertCircle className="h-4 w-4 text-primary" /> 5 pending approval
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border/50">
          <div>
            <CardTitle className="text-lg">Recent Invoices</CardTitle>
            <CardDescription>A list of recently generated patient bills.</CardDescription>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search invoice..." className="pl-10 h-9 bg-muted/30 border-none" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id} className="hover:bg-accent/30 transition-colors">
                  <TableCell className="font-mono text-xs font-bold text-muted-foreground uppercase">{inv.id}</TableCell>
                  <TableCell className="font-medium">{inv.patient}</TableCell>
                  <TableCell className="text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3 text-muted-foreground" /> {inv.date}
                    </div>
                  </TableCell>
                  <TableCell className="font-bold">₹{inv.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={inv.status === "Paid" ? "secondary" : inv.status === "Unpaid" ? "destructive" : "outline"}
                      className={cn(
                        "font-bold uppercase text-[10px]",
                        inv.status === "Paid" && "bg-green-100 text-green-700 hover:bg-green-100",
                        inv.status === "Unpaid" && "bg-red-100 text-red-700 hover:bg-red-100",
                        inv.status === "Partial" && "border-orange-200 text-orange-700"
                      )}
                    >
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground font-medium">{inv.method}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10">
                        <Printer className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-secondary hover:bg-secondary/10">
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