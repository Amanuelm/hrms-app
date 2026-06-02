import React from 'react';
import { Title, Text, Button, Card, Badge, Group, Select, Avatar, Progress } from '@mantine/core';
import { BarChart } from '@mantine/charts';
import { IconDownload, IconArrowRight, IconTrendingDown, IconShieldCheck } from '../components/Icons';
import { ChevronRight, Info } from 'lucide-react'; // Using Lucide for missing icons

const chartData = [
  { month: 'Jan', performance: 72 },
  { month: 'Feb', performance: 84 },
  { month: 'Mar', performance: 78 },
  { month: 'Apr', performance: 96 },
  { month: 'May', performance: 88 },
  { month: 'Jun', performance: 92 },
];

export default function PerformanceManagement() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Organizational Excellence</Title>
          <Text className="text-gray-500">Performance Hub</Text>
        </div>
        <Group>
          <Button variant="default" leftSection={<IconDownload size={16} />}>
            Download Report
          </Button>
          <Button color="dark" leftSection={<IconArrowRight size={16} />}>
            Start New Cycle
          </Button>
        </Group>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Performance Trends Chart */}
        <Card withBorder shadow="sm" radius="md" className="p-6 xl:col-span-2 flex flex-col h-full">
          <Group justify="space-between" mb="xl">
            <div>
              <Title order={3}>Team Performance Trends</Title>
              <Text size="sm" c="dimmed">Aggregated appraisal scores across departments (Q1 - Q3)</Text>
            </div>
            <Select 
              defaultValue="All Departments"
              data={['All Departments', 'Engineering', 'Sales']}
              w={200}
            />
          </Group>

          <div className="flex-1 mt-4">
            <BarChart
              h={250}
              data={chartData}
              dataKey="month"
              series={[{ name: 'performance', color: 'blue.6' }]}
              tickLine="y"
              gridAxis="y"
            />
          </div>

          <Group gap="xl" mt="xl" pt="md" style={{ borderTop: '1px solid #eee' }}>
            <Group gap="sm">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <IconTrendingDown size={20} className="rotate-180" />
              </div>
              <div>
                <Text size="xs" c="dimmed">Avg Score</Text>
                <Title order={3}>82.4%</Title>
              </div>
            </Group>
            <Group gap="sm">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <IconShieldCheck size={20} />
              </div>
              <div>
                <Text size="xs" c="dimmed">Compliance</Text>
                <Title order={3}>94.0%</Title>
              </div>
            </Group>
          </Group>
        </Card>

        {/* Active Cycles */}
        <Card withBorder shadow="sm" radius="md" className="p-6 flex flex-col h-full">
          <Title order={3} mb="xl">Active Cycles</Title>

          <div className="space-y-4 flex-1">
            <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/30">
              <Group justify="space-between" mb="xs">
                <Badge color="blue" size="sm" radius="sm">Annual 2023</Badge>
                <Text size="xs" fw={700} c="blue">12 Days Left</Text>
              </Group>
              <Text fw={600} size="sm" mb="xs">Q4 Annual Performance Review</Text>
              <Progress value={75} color="blue" size="sm" mb="xs" />
              <Text size="xs" c="dimmed">342 / 450 Employee self-reviews submitted</Text>
            </div>

            <div className="p-4 rounded-xl border border-gray-100">
              <Group justify="space-between" mb="xs">
                <Badge color="green" size="sm" radius="sm">Probation</Badge>
                <Text size="xs" c="dimmed">Ongoing</Text>
              </Group>
              <Text fw={600} size="sm" mb="xs">Q4 New Joiner Checkpoint</Text>
              <Progress value={30} color="green" size="sm" mb="xs" />
              <Text size="xs" c="dimmed">12 / 40 Reviews pending manager feedback</Text>
            </div>
          </div>

          <Button variant="default" fullWidth mt="md">
            View All Cycles
          </Button>
        </Card>
      </div>

      {/* Employee Spotlight + Pending Reviews */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Employee Spotlight */}
        <Card withBorder shadow="sm" radius="md" className="p-6 xl:col-span-2">
          <Group mb="xl" wrap="nowrap">
            <Avatar 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0YOVFi-S4bQJ15DXPwUYj_yItBn8bb_uPJ6PRM3CK8kJgPVOU2_uIUkKhAjlkLQwXavZR5bKd-Y5XFA1sshehSXJVNiOjhOseM111KO4-0ZlL_z5nDy-eXXFD5YTdxCay7eUQ7YJHcqUT6QuJRm_vl1yRMV4LwxK3nOFPXFNR9ZDnE7ns3nTPjc_Y46a444ACMSKEKjaYVuLJ83L7dz8uDI6VBTAARvWAnun4nvGarcx8b_KaTQMm6MuCrqC_P4h7_uSmng9Z7-1r" 
              size="lg"
              radius="xl"
            />
            <div style={{ flex: 1 }}>
              <Title order={3}>Selamawit Kebede</Title>
              <Text size="sm" c="dimmed">Senior Operations Lead • Product Design</Text>
            </div>
            <div className="text-right">
              <Group gap="xs" justify="flex-end" mb={4}>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                <Text fw={700} size="sm">Exceeds Expectations</Text>
              </Group>
              <Text size="xs" c="dimmed">Latest Rating: 4.8 / 5.0</Text>
            </div>
          </Group>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* KPIs */}
            <div>
              <Text size="xs" c="dimmed" fw={700} tt="uppercase" ls={1} mb="md">Key Performance Indicators</Text>
              <div className="space-y-4">
                {[
                  { name: 'Operational Efficiency', value: '92%', pct: 92 },
                  { name: 'Customer Satisfaction (CSAT)', value: '4.8 / 5', pct: 96 },
                  { name: 'Budget Adherence', value: '85%', pct: 85 },
                ].map((kpi, i) => (
                  <div key={i}>
                    <Group justify="space-between" mb={4}>
                      <Text size="xs" fw={600}>{kpi.name}</Text>
                      <Text size="xs" fw={600} c="blue">{kpi.value}</Text>
                    </Group>
                    <Progress value={kpi.pct} color="blue" size="sm" />
                  </div>
                ))}
              </div>
            </div>

            {/* OKRs */}
            <div>
              <Text size="xs" c="dimmed" fw={700} tt="uppercase" ls={1} mb="md">Objectives & Key Results (OKRs)</Text>
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50">
                  <Text fw={600} size="sm" mb={4}>Modernize HR Workflow</Text>
                  <Text size="xs" c="dimmed" mb="sm">KR: Implement 3 automated appraisal modules by Q4.</Text>
                  <Group gap="sm" align="center">
                    <Progress value={66} color="green" size="sm" className="flex-1" />
                    <Text size="xs" fw={700}>66%</Text>
                  </Group>
                </div>
                <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50">
                  <Text fw={600} size="sm" mb={4}>Talent Development</Text>
                  <Text size="xs" c="dimmed" mb="sm">KR: Mentor 5 junior analysts to certification level.</Text>
                  <Group gap="sm" align="center">
                    <Progress value={100} color="blue" size="sm" className="flex-1" />
                    <Text size="xs" fw={700}>100%</Text>
                  </Group>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Pending Reviews */}
        <Card withBorder shadow="sm" radius="md" className="p-0 flex flex-col overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <Title order={4}>Pending Reviews</Title>
            <Badge color="red" variant="light">Action Required (4)</Badge>
          </div>

          <div className="flex-1 overflow-y-auto">
            {[
              { initials: 'AA', name: 'Abebe Alemu', role: 'Operations Analyst • Manager Review', due: 'Due Today', dueColor: 'red', color: 'indigo' },
              { initials: 'MT', name: 'Marta Tadesse', role: 'UX Designer • Peer Review', due: 'Due in 2d', dueColor: 'gray', color: 'teal' },
              { initials: 'DK', name: 'Dawit Kasahun', role: 'Security Head • Self Appraisal', due: 'Due in 5d', dueColor: 'gray', color: 'blue' },
              { initials: 'YI', name: 'Yonas Isaac', role: 'HR Officer • Finalization', due: 'Due in 1w', dueColor: 'gray', color: 'gray' },
            ].map((review, i) => (
              <div key={i} className="flex items-center gap-3 p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer">
                <Avatar color={review.color} radius="xl">{review.initials}</Avatar>
                <div className="flex-1 min-w-0">
                  <Text size="sm" fw={600} truncate>{review.name}</Text>
                  <Text size="xs" c="dimmed" truncate>{review.role}</Text>
                </div>
                <div className="text-right flex items-center gap-1 shrink-0">
                  <Text size="xs" fw={700} c={review.dueColor}>{review.due}</Text>
                  <ChevronRight size={16} className="text-gray-400" />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-blue-50 border-t border-blue-100 flex items-center gap-3 mt-auto">
            <Info size={18} className="text-blue-600 shrink-0" />
            <Text size="xs" c="dark.7">Manager training for "Feedback Effectiveness" starts tomorrow at 10:00 AM.</Text>
          </div>
        </Card>
      </div>
    </div>
  );
}
