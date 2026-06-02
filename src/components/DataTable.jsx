import React from 'react';
import { Card, Table, Pagination } from '@mantine/core';
import AppLoadingOverlay from './AppLoadingOverlay';

const TD_CENTERED = 'px-6 py-4 whitespace-nowrap text-sm text-center text-gray-600 align-middle';

export function DataTable({
  columns,
  data,
  rowKey,
  page,
  onPageChange,
  totalCount,
  pageSize = 10,
  isLoading,
  emptyMessage = 'No records found.',
  onRowClick,
  paginationColor = 'dark',
}) {
  const totalPages = Math.ceil((totalCount || 0) / pageSize);

  return (
    <Card
      withBorder
      shadow="sm"
      radius="md"
      className="p-6 border-gray-200 relative min-h-[200px]"
    >
      <AppLoadingOverlay isLoading={isLoading} />

      <Table highlightOnHover verticalSpacing="sm" withTableBorder={false}>
        <Table.Thead className="bg-white">
          <Table.Tr>
            {columns.map((col, idx) => (
              <Table.Th
                key={col.header || idx}
                className={`text-gray-600 font-semibold ${TD_CENTERED} ${col.className || ''}`}
                style={{ borderBottom: '1px solid #e5e7eb' }}
              >
                {col.header}
              </Table.Th>
            ))}
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {data.map((row, index) => (
            <Table.Tr
              key={rowKey(row, index)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`${
                onRowClick ? 'cursor-pointer' : ''
              } hover:bg-gray-50 transition-colors`}
              style={{ borderBottom: '1px solid #e5e7eb' }}
            >
              {columns.map((col, idx) => (
                <Table.Td
                  key={col.header || idx}
                  className={`${TD_CENTERED} ${col.className || ''}`}
                >
                  {col.render
                    ? col.render(row, index)
                    : col.accessor
                    ? String(row[col.accessor] ?? '')
                    : ''}
                </Table.Td>
              ))}
            </Table.Tr>
          ))}

          {data.length === 0 && !isLoading && (
            <Table.Tr>
              <Table.Td
                colSpan={columns.length}
                className="p-6 text-center text-gray-500 border-none"
              >
                {emptyMessage}
              </Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>

      <div className="p-4 flex justify-end mt-4">
        <Pagination
          total={totalPages}
          value={page}
          onChange={onPageChange}
          color={paginationColor}
        />
      </div>
    </Card>
  );
}

export default DataTable;
