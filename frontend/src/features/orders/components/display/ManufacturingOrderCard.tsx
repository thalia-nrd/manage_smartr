'use client';

import { PdfIcon } from '@/components/common/PdfIcon';
import { Textarea } from '@/components/ui/textarea';
import { OrderType } from '../../types/orderType';
import { OrderStatus } from './OrderStatus';

interface ManufacturingOrderCardProps {
  order: OrderType;
}

export const ManufacturingOrderCard = ({
  order,
}: ManufacturingOrderCardProps) => {
  return (
    <div className="bg-white rounded-xl border-2 border-blue-500 shadow-md p-6 space-y-4">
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

      {/* PDF List */}
      <div className="space-y-2">
        {order.pdfs.map((pdf) => (
          <div key={pdf.id} className="flex items-center gap-3">
            <PdfIcon size="sm" className="text-red-500" />
            <span className="text-gray-700">{pdf.name}</span>
          </div>
        ))}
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
      <div className="flex justify-center">
        <OrderStatus status={order.status} isEditable={false} />
      </div>
    </div>
  );
};
