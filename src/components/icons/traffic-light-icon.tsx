import React from 'react';
import { TrafficLight as TrafficLightType } from '@/lib/types';
import { TrafficSignal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrafficLightIconProps {
  status: TrafficLightType['status'];
  className?: string;
}

export const TrafficLightIcon = ({ status, className }: TrafficLightIconProps) => {
    const colorClass = {
        'red': 'text-red-500',
        'yellow': 'text-yellow-500',
        'green': 'text-green-500',
        'normal': 'text-muted-foreground'
    }[status];

    const isLit = status !== 'normal';

    return <TrafficSignal className={cn(colorClass, isLit && 'drop-shadow-[0_0_5px_currentColor]', className)} />;
};
