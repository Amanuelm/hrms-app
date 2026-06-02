import React, { useState } from 'react';
import { Title, Text, Button, Card, Badge, Group, Avatar, ThemeIcon, ActionIcon, Progress } from '@mantine/core';
import DataTable from '../components/DataTable';
import { IconPlus, IconEye, IconCheck, IconX, IconUsers } from '../components/Icons';
import { CalendarDays, Baby, Cross } from 'lucide-react';

const approvalData = [
  {
    id: 1,
    employee: { name: 'Abebe Kebede', role: 'Software Engineer', initials: 'AK', color: 'blue' },
    type: 'Annual',
    dates: 'Aug 12 - Aug 15',
    duration: '4 Days',
    status: 'Pending'
  },
  {
    id: 2,
    employee: { name: 'Marta Tadesse', role: 'HR Officer', initials: 'MT', color: 'teal' },
    type: 'Sick',
    dates: 'Jul 28 - Jul 29',
    duration: '2 Days',
    status: 'Approved'
  }
];

export default function LeaveManagement() {
  const [page, setPage] = useState(1);

  const renderStatus = (status) => {
    if (status.toLowerCase() === 'pending') {
      return <Badge color="yellow" variant="light">Pending</Badge>;
    }
    return <Badge color="green" variant="light">Approved</Badge>;
  };

  const columns = [
    {
      header: 'Employee',
      render: (row) => (
        <Group wrap="nowrap">
          <Avatar color={row.employee.color} radius="md">{row.employee.initials}</Avatar>
          <div className="text-left">
            <Text fw={600} size="sm" lh={1.2}>{row.employee.name}</Text>
            <Text size="xs" c="dimmed">{row.employee.role}</Text>
          </div>
        </Group>
      )
    },
    { header: 'Type', accessor: 'type' },
    { header: 'Dates', accessor: 'dates', className: 'text-gray-500' },
    { header: 'Duration', accessor: 'duration' },
    { header: 'Status', render: (row) => renderStatus(row.status) },
    {
      header: 'Actions',
      render: (row) => (
        <Group gap={4} justify="flex-end" wrap="nowrap">
          {row.status === 'Pending' ? (
            <>
              <ActionIcon color="green" variant="subtle"><IconCheck size={18} /></ActionIcon>
              <ActionIcon color="red" variant="subtle"><IconX size={18} /></ActionIcon>
            </>
          ) : (
            <ActionIcon color="blue" variant="subtle"><IconEye size={18} /></ActionIcon>
          )}
        </Group>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Leave Management</Title>
          <Text className="text-gray-500">Review balance, manage approvals, and view holiday schedule.</Text>
        </div>
        <Button color="dark" leftSection={<IconPlus size={16} />}>
          Request Leave
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card withBorder shadow="sm" radius="md" className="p-6">
          <ThemeIcon size="xl" radius="md" variant="light" color="blue" mb="md">
            <CalendarDays size={20} />
          </ThemeIcon>
          <Text size="xs" fw={700} c="dimmed" mb={4}>Annual Leave</Text>
          <Title order={3} className="flex items-baseline gap-1">14 <span className="text-sm font-normal text-gray-500">days</span></Title>
          <Progress value={65} color="blue" size="sm" mt="md" />
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <ThemeIcon size="xl" radius="md" variant="light" color="red" mb="md">
            <Cross size={20} />
          </ThemeIcon>
          <Text size="xs" fw={700} c="dimmed" mb={4}>Sick Leave</Text>
          <Title order={3} className="flex items-baseline gap-1">08 <span className="text-sm font-normal text-gray-500">days</span></Title>
          <Progress value={40} color="red" size="sm" mt="md" />
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <ThemeIcon size="xl" radius="md" variant="light" color="green" mb="md">
            <Baby size={20} />
          </ThemeIcon>
          <Text size="xs" fw={700} c="dimmed" mb={4}>Maternity</Text>
          <Title order={3} className="flex items-baseline gap-1">90 <span className="text-sm font-normal text-gray-500">days</span></Title>
          <Progress value={100} color="green" size="sm" mt="md" />
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <ThemeIcon size="xl" radius="md" variant="light" color="indigo" mb="md">
            <IconUsers size={20} />
          </ThemeIcon>
          <Text size="xs" fw={700} c="dimmed" mb={4}>Paternity</Text>
          <Title order={3} className="flex items-baseline gap-1">03 <span className="text-sm font-normal text-gray-500">days</span></Title>
          <Progress value={100} color="indigo" size="sm" mt="md" />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Group justify="space-between" align="flex-end" mb="sm">
            <Title order={4}>Approval Queue</Title>
            <Badge color="red" variant="filled">4 Pending</Badge>
          </Group>
          <DataTable 
            columns={columns}
            data={approvalData}
            rowKey={(row) => row.id}
            page={page}
            onPageChange={setPage}
            totalCount={approvalData.length}
            pageSize={10}
            isLoading={false}
          />
        </div>

        <Card withBorder shadow="sm" radius="md" className="p-6 flex flex-col">
          <Group justify="space-between" mb="xl">
            <Title order={4}>Holidays 2024</Title>
            <CalendarDays size={20} className="text-blue-600" />
          </Group>
          
          <div className="space-y-4 mb-6 flex-1">
            <Group wrap="nowrap">
              <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-800 flex flex-col items-center justify-center font-bold shrink-0">
                <Text size="10px" tt="uppercase" lh={1}>Jan</Text>
                <Text size="lg" lh={1}>07</Text>
              </div>
              <div>
                <Text fw={600} size="sm">Genna (Christmas)</Text>
                <Text size="xs" c="dimmed">Religious Observance</Text>
              </div>
            </Group>

            <Group wrap="nowrap" className="bg-blue-50 rounded-lg p-2 -mx-2">
              <div className="w-12 h-12 rounded-lg bg-blue-600 text-white flex flex-col items-center justify-center font-bold shrink-0">
                <Text size="10px" tt="uppercase" lh={1}>Mar</Text>
                <Text size="lg" lh={1}>02</Text>
              </div>
              <div>
                <Text fw={700} c="blue.7" size="sm">Adwa Victory Day</Text>
                <Text size="xs" c="dimmed">National Public Holiday</Text>
              </div>
            </Group>

            <Group wrap="nowrap">
              <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-800 flex flex-col items-center justify-center font-bold shrink-0">
                <Text size="10px" tt="uppercase" lh={1}>May</Text>
                <Text size="lg" lh={1}>05</Text>
              </div>
              <div>
                <Text fw={600} size="sm">Patriots' Victory Day</Text>
                <Text size="xs" c="dimmed">National Holiday</Text>
              </div>
            </Group>
          </div>

          <Button variant="default" fullWidth mt="md">
            View Full Year Calendar
          </Button>
        </Card>
      </div>
    </div>
  );
}
