import { Card, CardTitle } from '@/components/ui/card';
import { PropsWithChildren } from 'react';

export const DashboardCard = ({ children }: PropsWithChildren) => (
  <Card className="bg-white/60 py-4 [&>div]:px-5 gap-4">{children}</Card>
);

export const DashboardTitle = ({ children }: PropsWithChildren) => (
  <CardTitle className="text-lg font-extrabold gap-0">{children}</CardTitle>
);
