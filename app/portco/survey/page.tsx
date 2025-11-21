"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2, Save, UploadCloud, Info } from "lucide-react"
import Link from "next/link"

export default function SurveyPage() {
    return (
        <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950/50">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <Link className="flex items-center gap-2" href="/">
                            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                                <span className="text-secondary-foreground font-bold text-sm">O</span>
                            </div>
                            <span className="font-bold text-lg">Oakley</span>
                        </Link>
                        <Separator orientation="vertical" className="h-6" />
                        <div className="text-sm font-medium text-muted-foreground">Acme Corp - Q3 2024 Survey</div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-sm text-muted-foreground hidden sm:block">Progress: <span className="font-medium text-foreground">45%</span></div>
                        <div className="w-24 h-2 bg-secondary/10 rounded-full overflow-hidden hidden sm:block">
                            <div className="h-full bg-secondary w-[45%]" />
                        </div>
                        <Button variant="outline" size="sm">
                            <Save className="mr-2 h-4 w-4" />
                            Save Draft
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container py-8 max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">ESG Assessment</h1>
                    <p className="text-muted-foreground mt-2">
                        Please complete the following sections. Your responses will be used to calculate your ESG score.
                    </p>
                </div>

                <Tabs defaultValue="social" className="space-y-8">
                    <TabsList className="grid w-full grid-cols-3 h-12 bg-background border p-1">
                        <TabsTrigger value="environmental" className="text-base">Environmental</TabsTrigger>
                        <TabsTrigger value="social" className="text-base">Social</TabsTrigger>
                        <TabsTrigger value="governance" className="text-base">Governance</TabsTrigger>
                    </TabsList>

                    <TabsContent value="environmental" className="space-y-6">
                        <Card className="border-t-4 border-t-green-500 shadow-sm">
                            <CardHeader>
                                <CardTitle>Environmental Metrics</CardTitle>
                                <CardDescription>Please provide data regarding your environmental impact.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <Label className="text-base font-medium">Total Energy Consumption (kWh)</Label>
                                        <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full font-medium">Required</span>
                                    </div>
                                    <Input type="number" placeholder="0.00" className="max-w-md" />
                                    <p className="text-xs text-muted-foreground flex items-center">
                                        <Info className="h-3 w-3 mr-1" /> Include both renewable and non-renewable sources.
                                    </p>
                                </div>
                                <Separator />
                                <div className="space-y-4">
                                    <Label className="text-base font-medium">Do you have a GHG emissions reduction target?</Label>
                                    <RadioGroup defaultValue="no" className="flex gap-6">
                                        <div className="flex items-center space-x-2 border rounded-lg p-4 w-32 hover:bg-muted/50 cursor-pointer transition-colors">
                                            <RadioGroupItem value="yes" id="ghg-yes" />
                                            <Label htmlFor="ghg-yes" className="cursor-pointer flex-1">Yes</Label>
                                        </div>
                                        <div className="flex items-center space-x-2 border rounded-lg p-4 w-32 hover:bg-muted/50 cursor-pointer transition-colors">
                                            <RadioGroupItem value="no" id="ghg-no" />
                                            <Label htmlFor="ghg-no" className="cursor-pointer flex-1">No</Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="social" className="space-y-6">
                        <Card className="border-t-4 border-t-blue-500 shadow-sm">
                            <CardHeader>
                                <CardTitle>Social Metrics</CardTitle>
                                <CardDescription>Information about your workforce and community engagement.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <Label className="text-base font-medium">Employee Turnover Rate (%)</Label>
                                        <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full font-medium">Required</span>
                                    </div>
                                    <Input type="number" placeholder="e.g. 15" className="max-w-md" />
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <Label className="text-base font-medium">Diversity & Inclusion Policy</Label>
                                    <div className="rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                                        <div className="mx-auto flex max-w-[420px] flex-col items-center justify-center text-center">
                                            <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                                                <UploadCloud className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-lg font-semibold">Upload Policy Document</h3>
                                            <p className="mb-4 text-sm text-muted-foreground mt-2">
                                                Drag and drop your policy document here, or click to browse.
                                            </p>
                                            <Button variant="secondary" size="sm">Select File</Button>
                                        </div>
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <Label className="text-base font-medium">Health & Safety Incidents</Label>
                                    <Input type="number" placeholder="Number of incidents" className="max-w-md" />
                                    <Textarea placeholder="Provide additional context if needed..." className="mt-2 min-h-[100px]" />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="governance" className="space-y-6">
                        <Card className="border-t-4 border-t-purple-500 shadow-sm">
                            <CardHeader>
                                <CardTitle>Governance Metrics</CardTitle>
                                <CardDescription>Board composition and corporate policies.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-8">
                                <div className="space-y-4">
                                    <Label className="text-base font-medium">Board Independence</Label>
                                    <Select>
                                        <SelectTrigger className="max-w-md">
                                            <SelectValue placeholder="Select percentage range" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="0-25">0-25%</SelectItem>
                                            <SelectItem value="26-50">26-50%</SelectItem>
                                            <SelectItem value="51-75">51-75%</SelectItem>
                                            <SelectItem value="76-100">76-100%</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <Label className="text-base font-medium">Data Privacy Policy</Label>
                                    <div className="flex items-center justify-between border rounded-lg p-4">
                                        <div className="space-y-0.5">
                                            <Label htmlFor="privacy-policy" className="text-base">Policy Active</Label>
                                            <p className="text-sm text-muted-foreground">Is the policy currently in place and enforced?</p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroup defaultValue="yes" className="flex gap-4">
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="yes" id="pp-yes" />
                                                    <Label htmlFor="pp-yes">Yes</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="no" id="pp-no" />
                                                    <Label htmlFor="pp-no">No</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                <div className="mt-10 flex justify-end space-x-4 pb-10">
                    <Button variant="outline" size="lg">Cancel</Button>
                    <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                        <CheckCircle2 className="mr-2 h-5 w-5" />
                        Submit Survey
                    </Button>
                </div>
            </main>
        </div>
    )
}
