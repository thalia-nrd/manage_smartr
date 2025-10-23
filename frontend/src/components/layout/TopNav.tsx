'use client'

import React from 'react';
import { Logo } from '../common/Logo';
import { Chip } from '../ui/chip';
import ProjectSelect from '@/features/projects/components/ProjectSelect';
import { useStore } from '@/store';
import Link from 'next/link';


const TopNav = () => {
    const { selectedProject } = useStore((state) => state.project);

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between px-4 py-2 border-b border-gray-200">
            <div className="flex items-center gap-4">
                <Link href="/" className="flex items-center gap-2">
                    <Logo hideBg={true} size="sm" />
                </Link>

                <span className="text-gray-200">/</span>

                <span className="font-extrabold text-xl text-primary">
                    {selectedProject?.name}
                </span>

                {selectedProject && (
                    <Chip className="text-sm py-1.5 px-6" color="white" variant="default" size="md">
                        {selectedProject.clientName}
                    </Chip>
                )}

                <ProjectSelect />
            </div>

            {/* uncomment when project list page is ready and linked */}
            {/* <div className="flex items-center gap-2">
                <Link href="/" className="text-sm font-semibold">
                    See other projects
                </Link>
            </div> */}
        </nav>
    )
};

export default TopNav;