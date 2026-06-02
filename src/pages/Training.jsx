import React from 'react';
import { Title, Text, Button, Card, Badge, Group, TextInput, ThemeIcon, Progress, Avatar } from '@mantine/core';
import { IconSearch, IconPlus, IconUserPlus } from '../components/Icons';
import { BookOpen, Clock, LayoutGrid, Scale, Shield } from 'lucide-react';

const courses = [
  { id: 1, title: 'Code of Conduct & Ethics', type: 'compliance', duration: '2h 30m', modules: 4 },
  { id: 2, title: 'Advanced React Patterns', type: 'technical', duration: '5h 00m', modules: 8 },
  { id: 3, title: 'Leadership Fundamentals', type: 'soft-skills', duration: '3h 15m', modules: 5 },
  { id: 4, title: 'Data Privacy & GDPR', type: 'compliance', duration: '1h 45m', modules: 3 },
];

export default function Training() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Training & Development</Title>
          <Text className="text-gray-500">Empower your team with compliance and upskilling programs.</Text>
        </div>
        <Button color="dark" leftSection={<IconPlus size={16} />}>
          Create Course
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card withBorder shadow="sm" radius="md" className="p-6 lg:col-span-2 bg-gray-50/30">
          <Group justify="space-between" mb="xl">
            <Title order={3}>Course Catalog</Title>
            <TextInput 
              placeholder="Search courses..." 
              leftSection={<IconSearch size={16} />}
              radius="xl"
              w={250}
            />
          </Group>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map(course => (
              <Card key={course.id} withBorder shadow="sm" radius="md" className="p-4 flex flex-row gap-4 hover:shadow-md transition-shadow">
                <ThemeIcon size={64} radius="md" variant="light" color="blue">
                  <BookOpen size={32} />
                </ThemeIcon>
                <div className="flex flex-col flex-1">
                  <Badge 
                    size="xs" 
                    variant="light" 
                    color={
                      course.type === 'compliance' ? 'red' :
                      course.type === 'technical' ? 'indigo' :
                      'green'
                    }
                    mb={4}
                  >
                    {course.type.replace('-', ' ')}
                  </Badge>
                  <Text fw={700} size="sm" lh={1.2} mb="xs">{course.title}</Text>
                  
                  <Group gap="sm" mt="auto" mb="sm" c="dimmed">
                    <Group gap={4}><Clock size={12} /><Text size="xs">{course.duration}</Text></Group>
                    <Group gap={4}><LayoutGrid size={12} /><Text size="xs">{course.modules} Modules</Text></Group>
                  </Group>
                  <Button variant="default" size="xs" fullWidth>
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card withBorder shadow="sm" radius="md" className="p-6">
            <Title order={4} mb="xl">My Learning Progress</Title>
            
            <div className="space-y-6">
              <Group wrap="nowrap" align="flex-start">
                <ThemeIcon size="lg" radius="xl" variant="light" color="orange">
                  <Scale size={20} />
                </ThemeIcon>
                <div style={{ flex: 1 }}>
                  <Group justify="space-between" mb={2}>
                    <Text fw={700} size="sm">Labor Law Basics</Text>
                    <Text fw={700} size="xs" c="blue">80%</Text>
                  </Group>
                  <Text size="xs" c="dimmed" mb="xs">Module 4: Termination</Text>
                  <Progress value={80} color="blue" size="sm" mb="xs" />
                  <Button variant="default" size="xs" mt={4}>Resume</Button>
                </div>
              </Group>

              <Group wrap="nowrap" align="flex-start">
                <ThemeIcon size="lg" radius="xl" variant="light" color="teal">
                  <Shield size={20} />
                </ThemeIcon>
                <div style={{ flex: 1 }}>
                  <Group justify="space-between" mb={2}>
                    <Text fw={700} size="sm">IT Security</Text>
                    <Text fw={700} size="xs" c="teal">100%</Text>
                  </Group>
                  <Text size="xs" c="dimmed" mb="xs">Completed Oct 20</Text>
                  <Progress value={100} color="teal" size="sm" mb="xs" />
                  <Button variant="light" color="teal" size="xs" mt={4}>Certificate</Button>
                </div>
              </Group>
            </div>
          </Card>

          <Card withBorder shadow="sm" radius="md" className="p-6">
            <Title order={4} mb={4}>Manager Nominations</Title>
            <Text size="xs" c="dimmed" mb="xl">Assign courses to your team members.</Text>
            
            <div className="space-y-3">
              <Card withBorder p="sm" radius="md" className="bg-gray-50">
                <Group justify="space-between" wrap="nowrap">
                  <Group wrap="nowrap">
                    <Avatar color="indigo" radius="xl" size="sm">SM</Avatar>
                    <div>
                      <Text fw={700} size="xs">Selamawit Mesfin</Text>
                      <Text size="10px" c="dimmed">Leadership Fundamentals</Text>
                    </div>
                  </Group>
                  <Badge size="xs" variant="filled" color="blue">Nominated</Badge>
                </Group>
              </Card>

              <Card withBorder p="sm" radius="md" className="bg-gray-50">
                <Group justify="space-between" wrap="nowrap">
                  <Group wrap="nowrap">
                    <Avatar color="green" radius="xl" size="sm">YT</Avatar>
                    <div>
                      <Text fw={700} size="xs">Yared Tesfaye</Text>
                      <Text size="10px" c="dimmed">React Patterns</Text>
                    </div>
                  </Group>
                  <Badge size="xs" variant="light" color="gray">In Progress</Badge>
                </Group>
              </Card>
            </div>

            <Button variant="outline" color="blue" fullWidth mt="md" leftSection={<IconUserPlus size={16} />} style={{ borderStyle: 'dashed' }}>
              Nominate Employee
            </Button>
          </Card>
        </div>

      </div>
    </div>
  );
}
