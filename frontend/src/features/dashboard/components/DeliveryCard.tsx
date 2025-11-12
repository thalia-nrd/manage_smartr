import { Calendar } from '@/components/ui/calendar';
import { CardContent, CardHeader } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { DashboardType } from '../types/dashboardType';
import { DashboardCard, DashboardTitle } from './DashboardCard';

const DeliveryCard = ({ orders }: { orders?: DashboardType['order'] }) => {
  return (
    <DashboardCard>
      <CardHeader>
        <DashboardTitle>Delivery Update</DashboardTitle>
      </CardHeader>
      <CardContent className="min-w-80 space-y-4">
        {orders ? (
          <>
            <Calendar
              mode="multiple"
              selected={orders.map((order) => new Date(order.deliveryDate))}
              className="w-full rounded-md border shadow-sm"
              captionLayout="dropdown"
              onSelect={() => {}}
            />
            <div className="flex gap-4 px-2">
              {orders.map((order) => (
                <div key={order.id} className="w-full">
                  <p className="text-sm font-bold">Order No.</p>
                  <p className="font-light">{order.id}</p>
                </div>
              ))}
              {orders.map((order) => (
                <div key={order.id} className="w-full">
                  <p className="text-sm font-bold">Order Date</p>
                  <p className="font-light">
                    {(order.deliveryDate as Date)?.toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center text-sm text-muted-foreground flex justify-center items-center h-full w-full">
            <Spinner />
          </div>
        )}
      </CardContent>
    </DashboardCard>
  );
};

export default DeliveryCard;
