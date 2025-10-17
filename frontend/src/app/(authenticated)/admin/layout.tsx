import Sidebar from '@/components/layout/Sidebar';
import {
  BriefcaseBusinessIcon,
  HomeIcon,
  IdCardIcon,
  ReceiptTextIcon,
  StickyNoteIcon,
} from 'lucide-react';
import { PropsWithChildren } from 'react';

const adminMenu = [
  {
    label: 'Home',
    icon: <HomeIcon strokeWidth={2.5} />,
    href: '/admin',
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
    <div>
      <Sidebar items={adminMenu} />
      {children}
    </div>
  );
};

export default AdminLayout;
