"use client";

import { useState } from "react";
import { 
  Stethoscope, Thermometer, Activity, Clipboard, Pill, 
  TestTube, Calendar, Search, User, FileText, ChevronRight, Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";

export default function DoctorOPDPage() {
  const { toast } = useToast();
  const [activePatient, setActivePatient] = useState({
    id: "PT-8422",
    name: "Michael Chen",
    age: 45,
    gender: "Male",
    bloodGroup: "O-",
    weight: "78 kg",
    height: "175 cm",
    bp: "120/80 mmHg",
    temp: "98.6 °F"
  });

  const handleSave = () => {
    toast({
      title: "Assessment Saved",
      description: "Patient records have been updated successfully.",
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal-100 text-teal-700">
            <Stethoscope className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-primary">Doctor Consultation</h2>
            <p className="text-muted-foreground">Digital clinical assessments & prescriptions.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-teal-200 text-teal-700 hover:bg-teal-50">View Queue</Button>
          <Button onClick={handleSave} className="bg-secondary hover:bg-secondary/90">
            <Save className="mr-2 h-4 w-4" /> Save Record
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Patient Summary Column */}
        <Card className="lg:col-span-1 border-none shadow-sm h-fit">
          <CardHeader className="pb-3 border-b border-border/50">
            <div className="flex items-center gap-4">
              <Avatar className="h-14 w-14 border-2 border-secondary/20 shadow-inner">
                <AvatarFallback className="bg-secondary/5 text-secondary font-bold text-lg">MC</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <CardTitle className="text-lg">{activePatient.name}</CardTitle>
                <CardDescription className="font-mono text-xs">{activePatient.id}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-y-3">
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Demographics</div>
                <div className="text-sm font-semibold text-right">{activePatient.age}y • {activePatient.gender}</div>
                
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Blood Group</div>
                <div className="text-sm font-semibold text-right text-red-600">{activePatient.bloodGroup}</div>
              </div>
              
              <div className="h-px bg-border/50" />
              
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Vital Signs</h4>
                <div className="flex items-center justify-between p-2 rounded-md bg-muted/30">
                  <div className="flex items-center gap-2 text-xs">
                    <Activity className="h-3 w-3 text-blue-500" /> Blood Pressure
                  </div>
                  <span className="text-sm font-bold">{activePatient.bp}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-muted/30">
                  <div className="flex items-center gap-2 text-xs">
                    <Thermometer className="h-3 w-3 text-orange-500" /> Temperature
                  </div>
                  <span className="text-sm font-bold">{activePatient.temp}</span>
                </div>
              </div>
              
              <Button variant="ghost" className="w-full text-xs text-primary justify-between p-0 h-auto font-bold group">
                Full Medical History <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Clinical Workspace Column */}
        <div className="lg:col-span-3 space-y-6">
          <Tabs defaultValue="diagnosis" className="w-full">
            <TabsList className="bg-muted/50 p-1 mb-6">
              <TabsTrigger value="diagnosis" className="gap-2 px-6">
                <Clipboard className="h-4 w-4" /> Diagnosis
              </TabsTrigger>
              <TabsTrigger value="prescription" className="gap-2 px-6">
                <Pill className="h-4 w-4" /> Prescription
              </TabsTrigger>
              <TabsTrigger value="lab" className="gap-2 px-6">
                <TestTube className="h-4 w-4" /> Tests & Imaging
              </TabsTrigger>
              <TabsTrigger value="followup" className="gap-2 px-6">
                <Calendar className="h-4 w-4" /> Follow-up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="diagnosis" className="space-y-6 mt-0">
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6 space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Symptoms</label>
                      <Textarea placeholder="Describe reported symptoms..." className="min-h-[120px] bg-muted/30 border-none resize-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Clinical Observations</label>
                      <Textarea placeholder="Note your observations..." className="min-h-[120px] bg-muted/30 border-none resize-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Primary Diagnosis</label>
                    <Input placeholder="Enter diagnostic ICD code or name..." className="bg-muted/30 border-none" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prescription" className="space-y-4 mt-0">
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 bg-primary/5 p-4 rounded-lg border border-primary/10">
                      <div className="flex-1 space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Medicine Name</label>
                        <Input placeholder="Search medicine..." className="bg-background" />
                      </div>
                      <div className="w-24 space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Dosage</label>
                        <Input placeholder="1-0-1" className="bg-background" />
                      </div>
                      <div className="w-32 space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Duration</label>
                        <Input placeholder="5 Days" className="bg-background" />
                      </div>
                      <Button className="mt-6">Add</Button>
                    </div>

                    <div className="rounded-md border border-border/50">
                      <Table>
                        <TableHeader className="bg-muted/30">
                          <TableRow>
                            <TableHead>Medicine</TableHead>
                            <TableHead>Dosage</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Instructions</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell className="font-medium">Amoxicillin 500mg</TableCell>
                            <TableCell>1-0-1</TableCell>
                            <TableCell>7 Days</TableCell>
                            <TableCell className="text-xs italic text-muted-foreground">After meals</TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm" className="text-destructive">Remove</Button>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="lab" className="mt-0">
              <Card className="border-none shadow-sm">
                <CardContent className="pt-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-4 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-center space-y-2 hover:bg-accent/30 transition-colors cursor-pointer">
                      <TestTube className="h-8 w-8 text-muted-foreground" />
                      <p className="text-sm font-medium">Request Laboratory Test</p>
                      <p className="text-xs text-muted-foreground">Blood, Urine, Pathological tests</p>
                    </div>
                    <div className="p-4 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-center space-y-2 hover:bg-accent/30 transition-colors cursor-pointer">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                      <p className="text-sm font-medium">Request Imaging</p>
                      <p className="text-xs text-muted-foreground">X-Ray, MRI, CT Scan, Ultrasound</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}