'use client';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { OrderType } from '../../types/orderType';
import { OrderStatus } from './OrderStatus';

interface DeliveryOrderCardProps {
  order: OrderType;
}

export const DeliveryOrderCard = ({ order }: DeliveryOrderCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
      {/* Order# and Date */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Order#</p>
          <p className="font-medium text-gray-800">#{order.id}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Date</p>
          <p className="font-medium text-gray-800">
            {order.orderDate.toLocaleDateString('default', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* View Invoice PDF Button */}
      <div>
        <Button
          variant="default"
          className="bg-slate-800 hover:bg-slate-700 text-white"
        >
          View Invoice PDF
        </Button>
      </div>

      {/* Note Field */}
      <div>
        <p className="text-sm text-gray-600 mb-2">Note:</p>
        <Textarea
          placeholder="Tap to add text"
          className="min-h-[60px] resize-none"
        />
      </div>

      {/* Status */}
      <div className="flex justify-center bg-blue-50 rounded-lg py-3">
        <OrderStatus status={order.status} isEditable={false} />
      </div>
    </div>
  );
};
