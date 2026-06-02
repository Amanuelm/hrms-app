import React, { useState } from 'react';
import { Title, Text, Button, Card, Badge, Group, Avatar, ThemeIcon, Progress, ActionIcon } from '@mantine/core';
import DataTable from '../components/DataTable';
import { IconFilter, IconDownload, IconUserPlus, IconCheck, IconAlertCircle } from '../components/Icons';
import { FileWarning, Timer, FileText, FolderOpen, Laptop, GraduationCap, Gavel } from 'lucide-react';

const newHires = [
  {
    id: 1,
    name: 'Selamawit Mesfin',
    role: 'Senior Accountant',
    dept: 'Finance',
    joinDate: 'Oct 12, 2023',
    progress: 75,
    status: 'Complete',
    initials: 'SM',
    isAlert: false,
    color: 'blue'
  },
  {
    id: 2,
    name: 'Yared Tesfaye',
    role: 'Software Engineer',
    dept: 'Engineering',
    joinDate: 'Oct 15, 2023',
    progress: 25,
    status: 'Contract Missing',
    initials: 'YT',
    isAlert: true,
    color: 'teal'
  },
  {
    id: 3,
    name: 'Hirut Gebre',
    role: 'HR Assistant',
    dept: 'Operations',
    joinDate: 'Oct 18, 2023',
    progress: 90,
    status: 'Complete',
    initials: 'HG',
    isAlert: false,
    color: 'indigo'
  },
  {
    id: 4,
    name: 'Dawit Alemu',
    role: 'Legal Counsel',
    dept: 'Legal',
    joinDate: 'Oct 20, 2023',
    progress: 45,
    status: 'Complete',
    initials: 'DA',
    isAlert: false,
    color: 'grape'
  }
];

export default function OnboardingDashboard() {
  const [page, setPage] = useState(1);

  const columns = [
    {
      header: 'Employee',
      render: (row) => (
        <Group wrap="nowrap">
          <Avatar color={row.color} radius="xl">{row.initials}</Avatar>
          <div className="text-left">
            <Text fw={600} size="sm" lh={1.2}>{row.name}</Text>
            <Text size="xs" c="dimmed">{row.role}</Text>
          </div>
        </Group>
      )
    },
    { header: 'Department', accessor: 'dept', className: 'text-gray-500' },
    { 
      header: 'Join Date', 
      render: (row) => <Text size="sm" fw={row.isAlert ? 700 : 400} c={row.isAlert ? 'red' : 'dimmed'}>{row.joinDate}</Text> 
    },
    {
      header: 'Onboarding Status',
      render: (row) => (
        <div className="w-full max-w-[150px]">
          <Progress value={row.progress} color={row.isAlert ? 'red' : 'blue'} size="sm" mb="xs" />
          <Text size="10px" fw={700} c={row.isAlert ? 'red' : 'blue'}>
            {row.progress}% {row.status !== 'Complete' && `• ${row.status}`}
            {row.status === 'Complete' && 'Complete'}
          </Text>
        </div>
      )
    },
    {
      header: 'Action',
      className: 'text-right',
      render: (row) => row.isAlert ? (
        <Badge color="red" variant="filled" size="xs">Urgent</Badge>
      ) : (
        <Button variant="subtle" size="xs">Details</Button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Onboarding Workflow</Title>
          <Text className="text-gray-500 max-w-xl">
            Managing active employee transitions and mandatory compliance. <Text span fw={700} c="blue">Proclamation 1156/2019:</Text> Ensure all contracts are signed and documented within the legal timeline.
          </Text>
        </div>
        <Group>
          <Button variant="default" leftSection={<IconFilter size={16} />}>
            Filter By Dept
          </Button>
          <Button color="dark" leftSection={<IconDownload size={16} />}>
            Export Progress
          </Button>
        </Group>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group wrap="nowrap" mb="sm">
            <ThemeIcon size="xl" radius="md" variant="light" color="blue">
              <IconUserPlus size={20} />
            </ThemeIcon>
            <div>
              <Text size="10px" fw={700} c="dimmed" tt="uppercase">Active Hires</Text>
              <Title order={3}>24</Title>
            </div>
          </Group>
          <Text size="xs" fw={700} c="emerald">+3 since last month</Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group wrap="nowrap" mb="sm">
            <ThemeIcon size="xl" radius="md" variant="light" color="red">
              <FileWarning size={20} />
            </ThemeIcon>
            <div>
              <Text size="10px" fw={700} c="dimmed" tt="uppercase">Pending Contracts</Text>
              <Title order={3}>06</Title>
            </div>
          </Group>
          <Text size="xs" fw={700} c="red">1156/2019 Compliance Risk</Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group wrap="nowrap" mb="sm">
            <ThemeIcon size="xl" radius="md" variant="light" color="emerald">
              <IconCheck size={20} />
            </ThemeIcon>
            <div>
              <Text size="10px" fw={700} c="dimmed" tt="uppercase">Ready to Start</Text>
              <Title order={3}>12</Title>
            </div>
          </Group>
          <Text size="xs" fw={500} c="dimmed">Orientation scheduled</Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group wrap="nowrap" mb="sm">
            <ThemeIcon size="xl" radius="md" variant="light" color="indigo">
              <Timer size={20} />
            </ThemeIcon>
            <div>
              <Text size="10px" fw={700} c="dimmed" tt="uppercase">Avg. Cycle Time</Text>
              <Title order={3}>4.2d</Title>
            </div>
          </Group>
          <Text size="xs" fw={500} c="dimmed">Target: &lt; 5 days</Text>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <Group justify="space-between" align="flex-end" mb="sm">
            <Title order={4}>New Hire Progress</Title>
            <Badge color="blue" variant="outline">Live Tracking</Badge>
          </Group>
          
          <DataTable 
            columns={columns}
            data={newHires}
            rowKey={(row) => row.id}
            page={page}
            onPageChange={setPage}
            totalCount={newHires.length}
            pageSize={10}
            isLoading={false}
          />
          
          <Button variant="default" fullWidth mt="md">
            View All New Hires
          </Button>
        </div>

        <div className="space-y-6">
          <Card withBorder shadow="sm" radius="md" className="p-6">
            <Title order={4} mb="xl">Pending Tasks</Title>
            
            <div className="space-y-4">
              <Card withBorder p="sm" radius="md" style={{ borderColor: 'var(--mantine-color-red-2)', backgroundColor: 'var(--mantine-color-red-0)' }}>
                <Group wrap="nowrap" align="flex-start">
                  <ThemeIcon color="red" variant="transparent" size="md"><FileText size={20} /></ThemeIcon>
                  <div style={{ flex: 1 }}>
                    <Group justify="space-between" align="flex-start" mb={4}>
                      <Text fw={700} size="sm">Contract Generation</Text>
                      <Text size="9px" fw={900} c="red" tt="uppercase" ls={1}>Overdue</Text>
                    </Group>
                    <Text size="xs" c="dimmed" mb="xs">Yared Tesfaye - Law 1156 requires signing by EOD.</Text>
                    <Text size="xs" fw={700} c="red" className="hover:underline cursor-pointer">Generate Now</Text>
                  </div>
                </Group>
              </Card>

              <Card withBorder p="sm" radius="md">
                <Group wrap="nowrap" align="flex-start">
                  <ThemeIcon color="blue" variant="transparent" size="md"><FolderOpen size={20} /></ThemeIcon>
                  <div style={{ flex: 1 }}>
                    <Text fw={700} size="sm" mb={4}>Document Collection</Text>
                    <Text size="xs" c="dimmed" mb="xs">Hirut Gebre - Pending Degree Authentication.</Text>
                    <Group wrap="nowrap" align="center" gap="sm">
                      <Progress value={66} color="blue" size="sm" style={{ flex: 1 }} />
                      <Text size="10px" fw={700} c="dimmed">2/3 Files</Text>
                    </Group>
                  </div>
                </Group>
              </Card>

              <Card withBorder p="sm" radius="md">
                <Group wrap="nowrap" align="flex-start">
                  <ThemeIcon color="indigo" variant="transparent" size="md"><Laptop size={20} /></ThemeIcon>
                  <div style={{ flex: 1 }}>
                    <Text fw={700} size="sm" mb={4}>Hardware Assignment</Text>
                    <Text size="xs" c="dimmed" mb="xs">Selamawit Mesfin - Laptop & Badge allocation.</Text>
                    <Text size="xs" fw={700} c="blue" className="hover:underline cursor-pointer">Open IT Portal ↗</Text>
                  </div>
                </Group>
              </Card>
              
              <Card withBorder p="sm" radius="md" style={{ opacity: 0.6 }}>
                <Group wrap="nowrap" align="flex-start">
                  <ThemeIcon color="gray" variant="transparent" size="md"><GraduationCap size={20} /></ThemeIcon>
                  <div style={{ flex: 1 }}>
                    <Text fw={700} size="sm" c="dimmed" mb={4}>Induction</Text>
                    <Text size="xs" c="dimmed" mb="xs">Scheduled for next Monday for all batches.</Text>
                  </div>
                </Group>
              </Card>
            </div>
          </Card>

          <Card withBorder shadow="sm" radius="md" className="p-6 bg-gradient-to-br from-indigo-50 to-blue-50 border-blue-100 relative overflow-hidden">
            <div className="relative z-10">
              <Group gap={8} c="blue.7" mb="xs">
                <Gavel size={16} />
                <Text size="10px" fw={900} tt="uppercase" ls={1}>Legal Spotlight</Text>
              </Group>
              <Title order={4} mb="xs">Labour Proclamation 1156/2019</Title>
              <Text size="sm" c="gray.7" mb="xl" lh={1.6}>
                Article 4 states that a contract of employment shall be made in writing and signed by the parties. WINSSAS automates this with digital signatures compliant with Ethiopian law.
              </Text>
              <Button variant="white" fullWidth className="text-blue-700 border-blue-100">
                View Compliance Guidelines
              </Button>
            </div>
            <Gavel className="absolute -bottom-6 -right-6 text-blue-100/50 w-48 h-48 -rotate-12" />
          </Card>
        </div>
      </div>
    </div>
  );
}
