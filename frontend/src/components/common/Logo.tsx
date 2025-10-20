import React from 'react';

type logoProps = {
    size: 'xl' | 'sm' | 'xs';
    hideBg?: boolean;
};

const sizeClasses: Record<string, string> = {
    xl: 'w-[144px] h-[144px]',
    sm: 'w-[59px] h-[59px]',
    xs: 'w-[44px] h-[44px]',
};

export default function Logo( { size, hideBg = true }: logoProps) {
    return (
        <div className={hideBg ? '' : 'bg-transparent'}>
            <img src="/logo.png" alt="Logo" className={sizeClasses[size]} />
        </div>
    );
}