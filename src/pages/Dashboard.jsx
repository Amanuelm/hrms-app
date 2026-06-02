import React from 'react';
import { Title, Text, Button, Card, Badge, Group, Progress, ThemeIcon } from '@mantine/core';
import { BarChart } from '@mantine/charts';
import { IconNotes, IconUserPlus, IconUsers, IconTrendingDown, IconCalendar, IconSearch, IconAlertCircle, IconCheck } from '../components/Icons';
import { BellRing, Hourglass } from 'lucide-react';

const attendanceData = [
  { day: 'Mon', attendance: 80 },
  { day: 'Tue', attendance: 90 },
  { day: 'Wed', attendance: 70 },
  { day: 'Thu', attendance: 95 },
  { day: 'Fri', attendance: 85 },
  { day: 'Sat', attendance: 15 },
  { day: 'Sun', attendance: 10 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">System Overview</Title>
          <Text className="text-gray-500">Good morning, HR Admin. Here is what's happening today.</Text>
        </div>
        <Group>
          <Button variant="default" leftSection={<IconNotes size={16} />}>
            Process Payroll
          </Button>
          <Button color="dark" leftSection={<IconUserPlus size={16} />}>
            Add Employee
          </Button>
        </Group>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <IconUsers size={20} />
            </div>
            <Badge color="green" variant="light">+4%</Badge>
          </Group>
          <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Total Employees</Text>
          <Title order={3}>1,248</Title>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <IconNotes size={20} />
            </div>
            <Badge color="gray" variant="light">MTD</Badge>
          </Group>
          <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Monthly Payroll (ETB)</Text>
          <Title order={3}>4,820,500</Title>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
              <IconCalendar size={20} />
            </div>
            <Badge color="red" variant="light">Action Req.</Badge>
          </Group>
          <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Pending Leave</Text>
          <Title order={3}>12</Title>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="xs">
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <IconSearch size={20} />
            </div>
          </Group>
          <Text size="xs" color="dimmed" className="uppercase font-bold tracking-wider">Recruitment Pipeline</Text>
          <Title order={3} className="flex items-baseline gap-1">34 <span className="text-sm font-medium text-gray-500 normal-case">Candidates</span></Title>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card withBorder shadow="sm" radius="md" className="p-6 lg:col-span-2 flex flex-col h-full">
          <Group justify="space-between" mb="xl">
            <Title order={3}>Attendance Trends</Title>
            <Group gap={0}>
              <Button variant="default" size="xs" style={{ borderRight: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0 }}>Last 7 Days</Button>
              <Button variant="outline" size="xs" color="gray" style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}>Last 30 Days</Button>
            </Group>
          </Group>
          
          <div className="flex-1 mt-4">
            <BarChart
              h={250}
              data={attendanceData}
              dataKey="day"
              series={[{ name: 'attendance', color: 'blue.6' }]}
              tickLine="y"
              gridAxis="y"
            />
          </div>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6 flex flex-col h-full">
          <Group justify="space-between" mb="xl">
            <Title order={3}>Compliance Checklist</Title>
            <IconCheck size={20} className="text-gray-400" />
          </Group>
          
          <div className="space-y-3 flex-1">
            <Card withBorder p="sm" radius="md" style={{ borderColor: 'var(--mantine-color-red-2)', backgroundColor: 'var(--mantine-color-red-0)' }}>
              <Group wrap="nowrap" align="flex-start">
                <ThemeIcon color="red" variant="light" size="md"><IconAlertCircle size={16} /></ThemeIcon>
                <div>
                  <Text fw={700} size="sm">ERCA Tax Filing</Text>
                  <Text size="xs" c="dimmed">Deadline: June 30, 2026</Text>
                  <Text size="xs" c="red" fw={700} tt="uppercase" mt={4}>High Urgency</Text>
                </div>
              </Group>
            </Card>

            <Card withBorder p="sm" radius="md" className="hover:bg-gray-50 transition-colors">
              <Group wrap="nowrap" align="flex-start">
                <ThemeIcon color="blue" variant="light" size="md"><BellRing size={16} /></ThemeIcon>
                <div>
                  <Text fw={700} size="sm">POESSA Pension Report</Text>
                  <Text size="xs" c="dimmed">Monthly submission pending.</Text>
                </div>
              </Group>
            </Card>

            <Card withBorder p="sm" radius="md" className="hover:bg-gray-50 transition-colors">
              <Group wrap="nowrap" align="flex-start">
                <ThemeIcon color="gray" variant="light" size="md"><Hourglass size={16} /></ThemeIcon>
                <div>
                  <Text fw={700} size="sm">Probation Reviews (4)</Text>
                  <Text size="xs" c="dimmed">Due this week for IT department.</Text>
                </div>
              </Group>
            </Card>
          </div>

          <Button variant="default" fullWidth mt="md">
            View Full Report
          </Button>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-0 lg:col-span-2 relative h-48 bg-gray-900 border-none">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbzOBKysAt04R7u9aj_3_Je0i8aNRWa5a3r1lRdyiccH4vJ0yHzSqkm9QB4lz-Y7aJlDBDqGNWPzPSREz7KB3lmJ1S31hWdmG9_msWO5VlBnChsaGoMQQiMx1mfoYZFh8pEOsLg4jtsOLamiSVgEUDgK5dXH_VEVOJvwGsV0FJJmvK6NLI_QvJXACPDoebGcNEDm-ecRqT9dTX8zlWJuo1YNQi6iUJlEBsGqjMqvD14OnvQ1I-6SJNN-rHONM97sJIk930NKpGynCz" alt="Dashboard" className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent p-6 flex flex-col justify-center">
            <Title order={3} c="white" mb="xs">Performance Analytics v2.0</Title>
            <Text size="sm" c="gray.3" maw={400}>Our new predictive analytics engine is now live. Track employee turnover risks and department growth in real-time.</Text>
          </div>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Title order={3} mb="xl">Recruitment Flow</Title>
          
          <div className="space-y-6">
            <div>
              <Group justify="space-between" mb="xs">
                <Text size="xs" fw={700}>Sourcing</Text>
                <Text size="xs" c="dimmed">14 Candidates</Text>
              </Group>
              <Progress value={80} color="blue" size="sm" />
            </div>

            <div>
              <Group justify="space-between" mb="xs">
                <Text size="xs" fw={700}>Interviews</Text>
                <Text size="xs" c="dimmed">8 Candidates</Text>
              </Group>
              <Progress value={45} color="indigo" size="sm" />
            </div>

            <div>
              <Group justify="space-between" mb="xs">
                <Text size="xs" fw={700}>Offer Stage</Text>
                <Text size="xs" c="dimmed">2 Candidates</Text>
              </Group>
              <Progress value={15} color="teal" size="sm" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
