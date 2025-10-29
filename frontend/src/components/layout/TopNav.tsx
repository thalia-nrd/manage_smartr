'use client';

import ProjectSelect from '@/features/projects/components/ProjectSelect';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Logo } from '../common/Logo';

const TopNav = ({ className }: { className?: string }) => {
  return (
    <nav
      className={cn(
        'sticky top-0 z-50 flex items-center justify-between',
        className
      )}
    >
      <div className="flex items-center gap-5">
        <Link href="/" className="flex items-center gap-2">
          <Logo size="xs" />
        </Link>

        <span className="text-gray-200">/</span>

        <ProjectSelect />
      </div>

      {/* uncomment when project list page is ready and linked */}
      {/* <div className="flex items-center gap-2">
                <Link href="/" className="text-sm font-semibold">
                    See other projects
                </Link>
            </div> */}
    </nav>
  );
};

export default TopNav;
