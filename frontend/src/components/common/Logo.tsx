import React from 'react';

type logoProps = {
    size: 'xl' | 'sm' | 'xs';
    hideBg?: boolean;
};

const sizeClasses: Record<string, string> = {
    xl: 'w-48 h-48',
    sm: 'w-24 h-24',
    xs: 'w-12 h-12',
};

export default function Logo( { size, hideBg = true }: logoProps) {
    return (
        <div className={hideBg ? '' : 'bg-transparent'}>
            <img src="/logo.png" alt="Logo" className={sizeClasses[size]} />
        </div>
    );
}