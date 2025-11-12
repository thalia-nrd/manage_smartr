import { DashboardResponseType } from '@backend/types';

export interface DashboardType
  extends Omit<DashboardResponseType, 'project' | 'order'> {
  project: {
    startDate: Date;
    endDate: Date;
  } & DashboardResponseType['project'];
  order: Array<
    {
      deliveryDate: Date;
    } & DashboardResponseType['order'][number]
  >;
}
