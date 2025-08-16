import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Hospital, TrafficSignal, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                    Manage your system assets from this central hub.
                </p>
            </header>
            <div className="grid gap-6 md:grid-cols-2">
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                        <div className="space-y-1">
                            <CardTitle className="text-lg font-medium">
                                Hospitals
                            </CardTitle>
                             <CardDescription>
                                Add, edit, or remove hospital locations.
                            </CardDescription>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-lg">
                            <Hospital className="h-6 w-6 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">
                            Ensure ambulance destinations are up-to-date.
                        </p>
                    </CardContent>
                    <CardFooter>
                         <Link href="/admin/hospitals" passHref>
                           <Button variant="outline">
                                Manage Hospitals <ArrowRight className="ml-2 h-4 w-4" />
                           </Button>
                        </Link>
                    </CardFooter>
                </Card>
                <Card className="hover:shadow-lg transition-shadow">
                     <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                        <div className="space-y-1">
                            <CardTitle className="text-lg font-medium">
                                Traffic Lights
                            </CardTitle>
                             <CardDescription>
                                Add, edit, or remove traffic signals.
                            </CardDescription>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-lg">
                            <TrafficSignal className="h-6 w-6 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">
                            Keep the network of controlled intersections accurate.
                        </p>
                    </CardContent>
                    <CardFooter>
                         <Link href="/admin/traffic-lights" passHref>
                           <Button variant="outline">
                                Manage Traffic Lights <ArrowRight className="ml-2 h-4 w-4" />
                           </Button>
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
