'use client';

import { useState } from 'react';
import { PdfIcon } from '@/components/common/PdfIcon';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { OrderType, OrderStatusValue } from '../../types/orderType';

interface ManufacturingOrderCardProps {
  order: OrderType;
  onStatusChange?: (orderId: string, newStatus: OrderStatusValue) => void;
  isUpdating?: boolean;
}

const manufacturerStatusOptions = [
  { value: 'ordered', label: 'Order Confirmed' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'manufactured', label: 'Manufactured' },
];

export const ManufacturingOrderCard = ({
  order,
  onStatusChange,
  isUpdating = false,
}: ManufacturingOrderCardProps) => {
  const [note, setNote] = useState('');

  const handleStatusChange = (newStatus: string) => {
    if (onStatusChange && newStatus !== order.status) {
      onStatusChange(order.id, newStatus as OrderStatusValue);
    }
  };

  const currentStatusLabel = manufacturerStatusOptions.find(
    (opt) => opt.value === order.status
  )?.label || order.status;

  return (
    <div className="bg-white rounded-xl border-2 border-blue-500 shadow-md p-6 space-y-4">
      {/* Order# and Date */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Order#</p>
          <p className="font-medium text-gray-800 text-sm">#{order.id.slice(0, 8)}...</p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Delivery Date</p>
          <p className="font-medium text-gray-800">
            {order.deliveryDate.toLocaleDateString('default', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })}
          </p>
        </div>
      </div>

      {/* PDF List */}
      <div className="space-y-2">
        <p className="text-sm text-gray-600">PDFs ({order.pdfs?.length || 0}):</p>
        {order.pdfs?.map((pdf) => (
          <div key={pdf.id} className="flex items-center gap-3">
            <PdfIcon size="sm" className="text-red-500" />
            <span className="text-gray-700 text-sm">{pdf.name}</span>
          </div>
        ))}
      </div>

      {/* Note Field */}
      <div>
        <p className="text-sm text-gray-600 mb-2">Note:</p>
        <Textarea
          placeholder="Tap to add text"
          className="min-h-[60px] resize-none"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      {/* Status Dropdown */}
      <div className="flex justify-center bg-amber-50 rounded-lg py-3">
        <Select
          value={order.status}
          onValueChange={handleStatusChange}
          disabled={isUpdating}
        >
          <SelectTrigger className="w-48 bg-transparent border-none font-medium">
            <SelectValue>{currentStatusLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {manufacturerStatusOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
