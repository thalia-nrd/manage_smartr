// import { Table } from '@tanstack/react-table';
// import {
//   ChevronLeft,
//   ChevronRight,
//   ChevronsLeft,
//   ChevronsRight,
// } from 'lucide-react';

// import { Button } from '@/components/ui/button';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import { Dispatch, SetStateAction } from 'react';

// export interface PaginationType {
//   page: number;
//   size: number;
//   total: number;
//   fetch: (params?: { before?: string; after?: string }) => Promise<void>;
// }

// interface DataTablePaginationProps<TData> {
//   table: Table<TData>;
//   pagination: PaginationType;
//   setPagination: Dispatch<SetStateAction<PaginationType>>;
// }

// export function DataTablePagination<TData>({
//   table,
//   pagination,
//   setPagination,
// }: DataTablePaginationProps<TData>) {

//   return (
//     <div className="flex items-center justify-between px-2">
//       {/* <div className="flex-1 text-sm text-muted-foreground">
//         {table.getFilteredSelectedRowModel().rows.length} of{' '}
//         {table.getFilteredRowModel().rows.length} {t('rowsSelected')}
//       </div> */}
//       <div className="flex items-center flex-wrap sm:gap-2 gap-8">
//         <div className="flex items-center space-x-2">
//           <p className="text-sm font-medium">{t('rowsPerPage')}</p>
//           <Select
//             value={`${pagination.size}`}
//             onValueChange={(value) => {
//               table.setPageSize(Number(value));
//               setPagination((prev) => ({ ...prev, size: Number(value) }));
//             }}
//           >
//             <SelectTrigger className="h-8 w-[70px]">
//               <SelectValue placeholder={pagination.size} />
//             </SelectTrigger>
//             <SelectContent side="top">
//               {[10, 20, 30, 40, 50].map((pageSize) => (
//                 <SelectItem key={pageSize} value={`${pageSize}`}>
//                   {pageSize}
//                 </SelectItem>
//               ))}
//             </SelectContent>
//           </Select>
//         </div>
//         <div className="flex w-[100px] items-center justify-center text-sm font-medium">
//           {t('page')} {pagination.page} {t('of')} {pagination.total}
//         </div>
//         <div className="flex items-center space-x-2">
//           {!pagination?.fetch && (
//             <Button
//               variant="outline"
//               className="h-8 w-8 p-0 lg:flex"
//               onClick={() => {
//                 setPagination((prev) => ({ ...prev, page: 1 }));
//               }}
//               disabled={pagination.page <= 1}
//             >
//               <span className="sr-only">{t('goToFirstPage')}</span>
//               <ChevronsLeft />
//             </Button>
//           )}
//           <Button
//             variant="outline"
//             className="h-8 w-8 p-0"
//             onClick={() => {
//               setPagination((prev) => ({ ...prev, page: pagination.page - 1 }));
//               if (pagination.fetch && pagination?.info?.startCursor) {
//                 pagination.fetch({ before: pagination.info.startCursor });
//               }
//             }}
//             // disabled={
//             //   pagination?.fetch
//             //     ? !(
//             //         pagination.info?.hasPreviousPage &&
//             //         pagination.info?.startCursor
//             //       )
//             //     : pagination.page <= 1
//             // }
//           >
//             <span className="sr-only">{t('goToPrevPage')}</span>
//             <ChevronLeft />
//           </Button>
//           <Button
//             variant="outline"
//             className="h-8 w-8 p-0"
//             onClick={() => {
//               setPagination((prev) => ({ ...prev, page: pagination.page + 1 }));
//               if (pagination.fetch && pagination?.info?.endCursor) {
//                 pagination.fetch({ after: pagination.info.endCursor });
//               }
//             }}
//             // disabled={
//             //   pagination?.fetch
//             //     ? !(pagination.info?.hasNextPage && pagination.info?.endCursor)
//             //     : pagination.page >= pagination.total
//             // }
//           >
//             <span className="sr-only">{t('goToNextPage')}</span>
//             <ChevronRight />
//           </Button>
//           {!pagination?.fetch && (
//             <Button
//               variant="outline"
//               className="h-8 w-8 p-0 lg:flex"
//               onClick={() => {
//                 table.setPageIndex(table.getPageCount() - 1);
//                 setPagination((prev) => ({
//                   ...prev,
//                   page: pagination.total,
//                 }));
//               }}
//               disabled={pagination.page >= pagination.total}
//             >
//               <span className="sr-only">{t('goToLastPage')}</span>
//               <ChevronsRight />
//             </Button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
