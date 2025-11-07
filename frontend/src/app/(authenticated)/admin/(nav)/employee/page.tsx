'use client';

import Link from 'next/dist/client/link';
import { Button } from '@/components/ui/button';

//todo: implement employee list + navigation to detail page

const AdminEmployeesPage = () => {
  return (
    <div>
      <h1>EmployeesPage</h1>
      <Link href="/admin/employee/1">
        <Button>detail page</Button>
      </Link>
    </div>
  );
};

export default AdminEmployeesPage;
