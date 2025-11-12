import { fetchApi } from '@/lib/api';
import { DashboardResponseType } from '@backend/types';

export const getDashboard = async (
  projectId: string
): Promise<DashboardResponseType> => {
  const data = await fetchApi<DashboardResponseType>(
    `/api/client/${projectId}/dashboard`
  );
  return {
    ...data,
    project: {
      ...data.project,
      startDate: new Date(data.project.startDate),
      endDate: new Date(data.project.endDate),
    },
    order: data.order.map((order) => ({
      ...order,
      deliveryDate: new Date(order.deliveryDate),
    })),
  };
};
