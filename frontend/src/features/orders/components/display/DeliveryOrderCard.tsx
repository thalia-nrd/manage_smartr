'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { OrderType, OrderStatusValue } from '../../types/orderType';
import { InvoicePdfButton } from '@/features/invoices/components/InvoicePdfButton';

interface DeliveryOrderCardProps {
  order: OrderType;
  onStatusChange?: (orderId: string, newStatus: OrderStatusValue) => void;
  isUpdating?: boolean;
}

const driverStatusOptions = [
  { value: 'delivery', label: 'Delivering' },
  { value: 'delivered', label: 'Delivered' },
];

export const DeliveryOrderCard = ({
  order,
  onStatusChange,
  isUpdating = false,
}: DeliveryOrderCardProps) => {
  const [note, setNote] = useState('');

  const handleStatusChange = (newStatus: string) => {
    if (onStatusChange && newStatus !== order.status) {
      onStatusChange(order.id, newStatus as OrderStatusValue);
    }
  };

  const currentStatusLabel =
    driverStatusOptions.find((opt) => opt.value === order.status)?.label ||
    order.status;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
      {/* Order# and Delivery Date */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Order#</p>
          <p className="font-medium text-gray-800 text-sm">
            #{order.id.slice(0, 8)}...
          </p>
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

      {/* Delivery Address */}
      <div>
        <p className="text-sm text-gray-600 mb-1">Delivery Address</p>
        <p className="font-medium text-gray-800">
          {order.project?.siteAddress || 'No address provided'}
        </p>
      </div>

      {/* Client Info */}
      <div>
        <p className="text-sm text-gray-600 mb-1">Client</p>
        <p className="font-medium text-gray-800">
          {order.project?.user?.name || 'Unknown'}
        </p>
      </div>

      {/* View Invoice PDF Button */}
      {order.invoiceId && (
        <div>
          <InvoicePdfButton
            invoiceId={order.invoiceId}
            orderId={order.id}
            projectId={order.projectId}
            variant={'default'}
            display="View Invoice PDF"
          />
        </div>
      )}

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
      <div className="flex justify-center bg-blue-50 rounded-lg py-3">
        <Select
          value={order.status}
          onValueChange={handleStatusChange}
          disabled={isUpdating}
        >
          <SelectTrigger className="w-48 bg-transparent border-none font-medium">
            <SelectValue>{currentStatusLabel}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {driverStatusOptions.map((opt) => (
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
