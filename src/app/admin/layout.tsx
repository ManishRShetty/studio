'use client';

import React, { ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/hooks/use-auth';
import { AdminHeader } from '@/components/admin/admin-header';
import { 
    SidebarProvider, 
    Sidebar, 
    SidebarHeader, 
    SidebarContent, 
    SidebarMenu, 
    SidebarMenuItem, 
    SidebarMenuButton, 
    SidebarInset 
} from '@/components/ui/sidebar';
import { LayoutDashboard, Hospital, TrafficSignal, LogOut, Map } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
        <div className="flex h-screen items-center justify-center bg-background">
            <div className="space-y-4 w-full max-w-screen-lg p-4">
                <div className="flex gap-4">
                    <Skeleton className="h-[90vh] w-64" />
                    <div className="flex-1 space-y-4">
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-[calc(90vh-80px)] w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
  }

  return (
    <SidebarProvider>
        <Sidebar collapsible="icon" className="bg-sidebar text-sidebar-foreground">
            <SidebarHeader>
                <div className="flex items-center gap-2 p-2 justify-center group-data-[collapsible=icon]:justify-start">
                    <div className="p-2 bg-primary/20 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-primary">
                          <path d="M12.378 1.602a.75.75 0 00-.756 0L3.322 6.03a.75.75 0 00.168 1.342l4.336 1.35V14.25a.75.75 0 00.75.75h3.646a.75.75 0 00.75-.75v-5.528l4.336-1.35a.75.75 0 00.168-1.342L12.378 1.602zM12 15.75a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v3.188a.75.75 0 01-.75.75h-.008a.75.75 0 01-.75-.75v-3.188zM14.25 15a.75.75 0 00-.75.75v3.188c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75v-3.188a.75.75 0 00-.75-.75h-.008zM10.5 15.75a.75.75 0 01.75-.75h.008a.75.75 0 01.75.75v3.188a.75.75 0 01-.75.75h-.008a.75.75 0 01-.75-.75v-3.188zM9 15a.75.75 0 00-.75.75v3.188c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75v-3.188A.75.75 0 009.008 15H9z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-semibold text-primary group-data-[collapsible=icon]:hidden">ClearPath</h2>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                       <Link href="/admin">
                           <SidebarMenuButton isActive={pathname === '/admin'} tooltip="Dashboard">
                               <LayoutDashboard />
                               Dashboard
                           </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                       <Link href="/admin/hospitals">
                           <SidebarMenuButton isActive={pathname.startsWith('/admin/hospitals')} tooltip="Hospitals">
                               <Hospital />
                               Hospitals
                           </SidebarMenuButton>
                       </Link>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                       <Link href="/admin/traffic-lights">
                           <SidebarMenuButton isActive={pathname.startsWith('/admin/traffic-lights')} tooltip="Traffic Lights">
                               <TrafficSignal />
                               Traffic Lights
                           </SidebarMenuButton>
                       </Link>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
             <SidebarMenu className="mt-auto">
                <SidebarMenuItem>
                    <Link href="/">
                       <SidebarMenuButton tooltip="Live Map">
                           <Map />
                           Live Map
                       </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
        </Sidebar>
        <SidebarInset>
            <div className="flex flex-col h-screen">
                <AdminHeader />
                <main className="flex-1 p-4 md:p-6 bg-muted/30 overflow-y-auto">{children}</main>
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
