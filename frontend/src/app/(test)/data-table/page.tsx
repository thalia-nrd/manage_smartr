'use client';

import { DataTable } from '@/components/table/DataTable';
import { DataTableColumnHeader } from '@/components/table/DataTableColumnHeader';
import { Input } from '@/components/ui/input';
import { createColumnHelper } from '@tanstack/react-table';

type DataType = any;

const c = createColumnHelper<DataType>();

const columns = [
  c.accessor('image', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Cost.image" />
    ),
  }),
  c.accessor('title', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Cost.ingredientTitle" />
    ),
  }),
  c.accessor('amount', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Cost.amount" />
    ),
    cell: ({ row, getValue }) => (
      <Input
        id={`${row.original.id}-amount`}
        type="number"
        className="w-[100px]"
        value={getValue()}
        onChange={(e) => {
          row.original.setAmount && row.original.setAmount(+e.target.value);
        }}
      />
    ),
  }),
  c.accessor('unit', {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Cost.unit" />
    ),
  }),
];

const IngredientTable = () => {
  return (
    <div className="space-y-4 w-full p-20">
      <DataTable columns={columns} data={[]} isFetching={true} />
    </div>
  );
};

export default IngredientTable;
