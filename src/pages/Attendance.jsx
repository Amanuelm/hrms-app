import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Title, Text, Button, Card, Badge, Group, Avatar, ThemeIcon, Select, ActionIcon } from '@mantine/core';
import { fetchAttendance, setPage } from '../store/slices/attendanceSlice';
import DataTable from '../components/DataTable';
import { IconDownload, IconCheck, IconUsers, IconFilter } from '../components/Icons';
import { Clock, UserX, TimerReset, Fingerprint } from 'lucide-react';

export default function Attendance() {
  const dispatch = useDispatch();
  const { list: attendanceData, totalCount, currentPage, status } = useSelector((state) => state.attendance);

  useEffect(() => {
    dispatch(fetchAttendance({ page: currentPage, pageSize: 10 }));
  }, [currentPage, dispatch]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Present': return 'green';
      case 'Late': return 'yellow';
      case 'Early Leave': return 'gray';
      case 'Absent': return 'red';
      default: return 'gray';
    }
  };

  const columns = [
    {
      header: 'Employee',
      render: (row) => (
        <Group wrap="nowrap">
          <Avatar color={row.color} radius="xl">{row.initials}</Avatar>
          <div className="text-left">
            <Text fw={600} size="sm" lh={1.2}>{row.name}</Text>
            <Text size="xs" c="dimmed">{row.dept}</Text>
          </div>
        </Group>
      )
    },
    { header: 'Check In', accessor: 'checkIn', className: 'text-gray-500' },
    { header: 'Check Out', accessor: 'checkOut', className: 'text-gray-500' },
    { header: 'Duration', accessor: 'duration', className: 'font-bold' },
    {
      header: 'Status',
      render: (row) => (
        <Badge color={getStatusColor(row.status)} variant="light">
          {row.status}
        </Badge>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Attendance Tracking</Title>
          <Text className="text-gray-500">Monitor daily timesheets, sync biometric data, and review exceptions.</Text>
        </div>
        <Group>
          <Button variant="default" leftSection={<IconDownload size={16} />}>
            Export Log
          </Button>
          <Button color="dark" leftSection={<IconCheck size={16} />}>
            Approve Timesheets
          </Button>
        </Group>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card withBorder shadow="sm" radius="md" className="p-6 flex flex-row items-center gap-4">
          <ThemeIcon size="xl" radius="md" variant="light" color="blue">
            <IconUsers size={28} />
          </ThemeIcon>
          <div>
            <Title order={3}>142</Title>
            <Text size="xs" c="dimmed" fw={700} tt="uppercase">Present Today</Text>
          </div>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6 flex flex-row items-center gap-4">
          <ThemeIcon size="xl" radius="md" variant="light" color="yellow">
            <Clock size={28} />
          </ThemeIcon>
          <div>
            <Title order={3}>12</Title>
            <Text size="xs" c="dimmed" fw={700} tt="uppercase">Late Arrivals</Text>
          </div>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6 flex flex-row items-center gap-4">
          <ThemeIcon size="xl" radius="md" variant="light" color="red">
            <UserX size={28} />
          </ThemeIcon>
          <div>
            <Title order={3}>5</Title>
            <Text size="xs" c="dimmed" fw={700} tt="uppercase">Absent</Text>
          </div>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6 flex flex-row items-center gap-4">
          <ThemeIcon size="xl" radius="md" variant="light" color="grape">
            <TimerReset size={28} />
          </ThemeIcon>
          <div>
            <Title order={3}>24h</Title>
            <Text size="xs" c="dimmed" fw={700} tt="uppercase">Overtime Logged</Text>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 flex flex-col">
          <Group justify="space-between" align="flex-end" mb="sm">
            <Title order={4}>Daily Timesheet Log</Title>
            <Group gap="sm">
              <Select 
                defaultValue="Today (Oct 24)"
                data={['Today (Oct 24)', 'Yesterday', 'This Week']}
                size="xs"
              />
              <Button variant="default" size="xs" leftSection={<IconFilter size={14} />}>
                Filter
              </Button>
            </Group>
          </Group>
          
          <DataTable 
            columns={columns}
            data={attendanceData}
            rowKey={(row) => row.id}
            page={currentPage}
            onPageChange={(p) => dispatch(setPage(p))}
            totalCount={totalCount}
            pageSize={10}
            isLoading={status === 'loading'}
          />
        </div>

        <div className="space-y-6">
          <Card withBorder shadow="sm" radius="md" className="p-6 text-center bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100 relative overflow-hidden">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mx-auto mb-4 relative z-10">
              <Fingerprint size={32} className="text-blue-600" />
            </div>
            <Title order={4} mb={4} className="relative z-10">Biometric Device Sync</Title>
            <Text size="xs" c="dimmed" mb="md" className="relative z-10">Last synced: Today at 08:30 AM</Text>
            
            <Badge color="green" variant="light" size="lg" mb="xl" className="relative z-10">
              Live Connection Active
            </Badge>
            
            <Button variant="white" fullWidth className="relative z-10 text-blue-600 border-blue-200">
              Force Manual Sync
            </Button>
            
            {/* Background decoration */}
            <Fingerprint className="absolute -right-8 -bottom-8 text-blue-200/40 w-48 h-48 -rotate-12" />
          </Card>

          <Card withBorder shadow="sm" radius="md" className="p-6">
            <Group justify="space-between" mb="xl">
              <Title order={4}>Manager Exceptions</Title>
              <Badge color="red" variant="light" size="sm">2 Pending</Badge>
            </Group>

            <div className="space-y-4">
              <Card withBorder p="md" radius="md">
                <Group justify="space-between" mb="xs">
                  <Text fw={600} size="sm">Selamawit Mesfin</Text>
                  <Badge color="yellow" variant="filled" size="xs">Late (1h 15m)</Badge>
                </Group>
                <Text size="xs" c="dimmed" mb="sm">Reason: Traffic delay due to road closure.</Text>
                <Group grow>
                  <Button size="xs" color="blue">Approve</Button>
                  <Button size="xs" color="red" variant="outline">Reject</Button>
                </Group>
              </Card>

              <Card withBorder p="md" radius="md">
                <Group justify="space-between" mb="xs">
                  <Text fw={600} size="sm">Dawit Alemu</Text>
                  <Badge color="gray" variant="filled" size="xs">Early (1h)</Badge>
                </Group>
                <Text size="xs" c="dimmed" mb="sm">Reason: Medical appointment.</Text>
                <Group grow>
                  <Button size="xs" color="blue">Approve</Button>
                  <Button size="xs" color="red" variant="outline">Reject</Button>
                </Group>
              </Card>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
