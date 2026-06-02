import React, { useState } from 'react';
import { Title, Text, Button, Card, Badge, Group, Select } from '@mantine/core';
import DataTable from '../components/DataTable';
import { IconDownload, IconArrowRight, IconTrendingDown, IconShieldCheck, IconNotes, IconCurrencyDollar } from '../components/Icons';

const payrollData = [
  {
    id: 'WIN-042',
    name: 'Abebe Bikila',
    department: 'Logistics',
    grossPay: 'ETB 45,000.00',
    deductions: '- ETB 8,420.00',
    netPay: 'ETB 36,580.00',
    initials: 'AB',
  },
  {
    id: 'WIN-001',
    name: 'Marta Desalegn',
    department: 'Human Resources',
    grossPay: 'ETB 62,000.00',
    deductions: '- ETB 14,850.00',
    netPay: 'ETB 47,150.00',
    initials: 'MD',
  },
  {
    id: 'WIN-012',
    name: 'Tadesse Kassaye',
    department: 'Operations',
    grossPay: 'ETB 38,500.00',
    deductions: '- ETB 6,120.00',
    netPay: 'ETB 32,380.00',
    initials: 'TK',
  },
  {
    id: 'WIN-088',
    name: 'Selam Molla',
    department: 'Finance',
    grossPay: 'ETB 55,000.00',
    deductions: '- ETB 11,200.00',
    netPay: 'ETB 43,800.00',
    initials: 'SM',
  }
];

export default function PayrollManagement() {
  const [page, setPage] = useState(1);
  const [processingId, setProcessingId] = useState(null);

  const handleGeneratePayslip = (id) => {
    setProcessingId(id);
    setTimeout(() => setProcessingId(null), 2000);
  };

  const columns = [
    {
      header: 'Employee',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-100">
            {row.initials}
          </div>
          <div className="text-left">
            <p className="font-bold text-gray-800 leading-tight">{row.name}</p>
            <p className="text-[11px] text-gray-500">ID: {row.id}</p>
          </div>
        </div>
      )
    },
    { header: 'Department', render: (row) => <Badge variant="light" color="gray">{row.department}</Badge> },
    { header: 'Gross Pay', accessor: 'grossPay', className: 'text-right font-semibold' },
    { header: 'Deductions', render: (row) => <span className="text-red-600 font-medium">{row.deductions}</span>, className: 'text-right' },
    { header: 'Net Pay', accessor: 'netPay', className: 'text-right font-bold' },
    {
      header: 'Action',
      render: (row) => (
        <Button
          size="xs"
          variant={processingId === row.id ? 'filled' : 'light'}
          color={processingId === row.id ? 'green' : 'blue'}
          onClick={(e) => { e.stopPropagation(); handleGeneratePayslip(row.id); }}
        >
          {processingId === row.id ? 'Ready' : 'Generate Payslip'}
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Payroll Hub</Title>
          <Text className="text-gray-500">Ethiopian Compliance Period: October 2023</Text>
        </div>
        <Group>
          <Button variant="default" leftSection={<IconDownload size={16} />}>
            Export ERCA Report
          </Button>
          <Button color="dark" leftSection={<IconArrowRight size={16} />}>
            Run Monthly Payroll
          </Button>
        </Group>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Gross Payroll</Text>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <IconCurrencyDollar size={18} />
            </div>
          </Group>
          <Title order={3}>ETB 2,450,000</Title>
          <Text size="sm" c="teal" mt="sm" fw={500} className="flex items-center gap-1">
            <IconTrendingDown size={14} className="rotate-180" /> 4.2% vs last month
          </Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Net Pay</Text>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <IconCurrencyDollar size={18} />
            </div>
          </Group>
          <Title order={3}>ETB 1,825,400</Title>
          <Text size="sm" c="dimmed" mt="sm" fw={500}>142 Employees processed</Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Income Tax</Text>
            <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
              <IconNotes size={18} />
            </div>
          </Group>
          <Title order={3}>ETB 312,500</Title>
          <Text size="sm" c="teal" mt="sm" fw={500} className="flex items-center gap-1">
            <IconShieldCheck size={14} /> Compliance Passed
          </Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Pension</Text>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <IconNotes size={18} />
            </div>
          </Group>
          <Title order={3}>ETB 171,500</Title>
          <Text size="sm" c="dimmed" mt="sm" fw={500}>7% Employee Share</Text>
        </Card>
      </div>

      <Title order={4} className="mb-4">Employee Payroll List</Title>
      
      {/* Employee Payroll List using DataTable directly without extra wrappers */}
      <DataTable
        columns={columns}
        data={payrollData}
        rowKey={(row) => row.id}
        page={page}
        onPageChange={setPage}
        totalCount={142}
        pageSize={5}
        isLoading={false}
      />
    </div>
  );
}
