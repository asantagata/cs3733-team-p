import { FC, useState } from 'react';
import { Check } from 'lucide-react';

interface Props {
    message: string;
    className?: string;
    variant: 'success' | 'failure' | 'warning';
    shownNow?: boolean;
}

const Notification: FC<Props> = ({message, className, variant}) => {
    const variantStyles = {
        success: 'bg-green-100 text-green-600',
        failure: '',
        warning: ''
    }

    return (<div className={`${variantStyles[variant]} flex gap-2 p-4 rounded-xl border-1 border-gray-200 shadow-sm fixed left-[50%] top-[calc(57px+4*var(--spacing))] z-20 -translate-x-1/2 ${className}`}>
        <Check /> {message}
    </div>);
}

export default Notification;
