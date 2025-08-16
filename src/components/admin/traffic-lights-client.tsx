'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { TrafficLight } from '@/lib/types';
import { useFirestoreCollection } from '@/lib/hooks/use-firestore-collection';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { addTrafficLight, deleteTrafficLight } from '@/actions/admin';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2, Loader2, MapPin } from 'lucide-react';

interface TrafficLightsClientProps {
    initialData: TrafficLight[];
}

const formSchema = z.object({
    intersectionName: z.string().min(3, { message: 'Must be at least 3 characters.' }),
    latitude: z.coerce.number().min(-90).max(90),
    longitude: z.coerce.number().min(-180).max(180),
});

export function TrafficLightsClient({ initialData }: TrafficLightsClientProps) {
    const { data: trafficLights, loading } = useFirestoreCollection<TrafficLight>('trafficLights');
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const [isAddDialogOpen, setAddDialogOpen] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { intersectionName: '', latitude: 0, longitude: 0 },
    });

    const onSubmit = form.handleSubmit(async (data) => {
        startTransition(async () => {
            const formData = new FormData();
            Object.entries(data).forEach(([key, value]) => {
                formData.append(key, String(value));
            });
            const result = await addTrafficLight(formData);
            if (result.error) {
                toast({ variant: 'destructive', title: 'Error', description: JSON.stringify(result.error) });
            } else {
                toast({ title: 'Success', description: result.success });
                form.reset();
                setAddDialogOpen(false);
            }
        });
    });

    const handleDelete = (id: string) => {
        startTransition(async () => {
            const result = await deleteTrafficLight(id);
            if (result.error) {
                toast({ variant: 'destructive', title: 'Error', description: result.error });
            } else {
                toast({ title: 'Success', description: result.success });
            }
        });
    };
    
    const displayData = trafficLights.length > 0 ? trafficLights : initialData;

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Traffic Lights</h2>
                    <p className="text-muted-foreground">
                        A list of all traffic lights in the system.
                    </p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Light
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Traffic Light</DialogTitle>
                            <DialogDescription>
                                Fill in the details for the new intersection.
                            </DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={onSubmit} className="space-y-4">
                                <FormField control={form.control} name="intersectionName" render={({ field }) => (
                                    <FormItem><FormLabel>Intersection Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="latitude" render={({ field }) => (
                                        <FormItem><FormLabel>Latitude</FormLabel><FormControl><Input type="number" step="any" {...field} /></FormControl><FormMessage /></FormItem>
                                    )}/>
                                    <FormField control={form.control} name="longitude" render={({ field }) => (
                                        <FormItem><FormLabel>Longitude</FormLabel><FormControl><Input type="number" step="any" {...field} /></FormControl><FormMessage /></FormItem>
                                    )}/>
                                </div>
                                <DialogFooter>
                                    <Button type="button" variant="outline" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
                                    <Button type="submit" disabled={isPending}>
                                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Add Traffic Light
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    </DialogContent>
                </Dialog>
            </div>
            <div className="border rounded-lg">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Intersection</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading && displayData.length === 0 ? (
                           <TableRow><TableCell colSpan={3} className="text-center">Loading...</TableCell></TableRow>
                        ) : displayData.map((light) => (
                            <TableRow key={light.id}>
                                <TableCell className="font-medium">{light.intersectionName}</TableCell>
                                <TableCell className="text-muted-foreground text-sm flex items-center gap-1"><MapPin className="h-3 w-3" />{light.location.latitude.toFixed(4)}, {light.location.longitude.toFixed(4)}</TableCell>
                                <TableCell className="text-right">
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon" disabled={isPending}>
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the traffic light.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(light.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
