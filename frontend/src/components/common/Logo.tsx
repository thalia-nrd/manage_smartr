import React from 'react';

type logoProps = {
    size: 'xl' | 'sm' | 'xs';
    hideBg?: boolean;
};

const sizeClasses = {
    xl: {
        bg: 'w-[144px] h-[144px]',
        logo: 'w-[96px] h-[96px]',
        radius: 'rounded-[20px]',
    },
    sm: {
        bg: 'w-[60px] h-[60px]',
        logo: 'w-[32px] h-[32px]',
        radius: 'rounded-[6px]',
    },
    xs: {
        bg: 'w-[44px] h-[44px]',
        logo: 'w-[24px] h-[24px]',
        radius: 'rounded-[4px]',
    },
} as const;

export function Logo({ size, hideBg }: logoProps) {
    const current = sizeClasses[size];

    return (
        <div
        className={`flex flex-col items-center justify-center 
            ${ hideBg ? '' : 'bg-primary'} 
            ${ current.radius } 
            ${ current.bg }`}
        >
        <img
            src="/logo.png"
            alt="Logo"
            className={ current.logo }
        />
        </div>
    );
}