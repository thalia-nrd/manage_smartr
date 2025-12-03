import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import {
  BriefcaseBusinessIcon,
  HomeIcon,
  IdCardIcon,
  ReceiptTextIcon,
  StickyNoteIcon,
  FolderKanban,
} from 'lucide-react';
import { PropsWithChildren } from 'react';

const adminMenu = [
  {
    label: 'Home',
    icon: <HomeIcon strokeWidth={2.5} />,
    href: '/admin',
  },
  {
    label: 'Projects',
    icon: <FolderKanban strokeWidth={2.5} />,
    href: '/admin/project',
  },
  {
    label: 'Clients',
    icon: <BriefcaseBusinessIcon strokeWidth={2.5} />,
    href: '/admin/client',
  },
  {
    label: 'PDF Management',
    icon: <StickyNoteIcon strokeWidth={2.5} />,
    href: '/admin/pdfs',
  },
  {
    label: 'Order Management',
    icon: <ReceiptTextIcon strokeWidth={2.5} />,
    href: '/admin/orders',
  },
  {
    label: 'Emplooyees',
    icon: <IdCardIcon strokeWidth={2.5} />,
    href: '/admin/employee',
  },
];

const AdminLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="px-12 py-8 flex flex-col gap-8 h-screen">
      <TopNav />
      <div className="flex gap-12 h-full">
        <Sidebar items={adminMenu} />
        <div className="w-full px-8 overflow-y-scroll">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
