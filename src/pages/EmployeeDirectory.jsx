import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Title, Text, Button, Card, Badge, Group, Avatar, ThemeIcon, ActionIcon, Select, Modal, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { fetchEmployees, addEmployee } from '../store/slices/employeeSlice';
import DataTable from '../components/DataTable';
import { IconUserPlus, IconUsers, IconShieldCheck, IconSearch, IconDownload, IconEdit, IconEye } from '../components/Icons';
import { Hourglass, FileText, TrendingUp } from 'lucide-react';

export default function EmployeeDirectory() {
  const dispatch = useDispatch();
  const { list: employees, totalCount, currentPage, status } = useSelector((state) => state.employees);
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      department: '',
      position: '',
      status: 'Permanent',
      tin: '',
    },
    validate: {
      name: (value) => (value.length < 2 ? 'Name must have at least 2 letters' : null),
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      department: (value) => (value.length === 0 ? 'Department is required' : null),
    },
  });

  useEffect(() => {
    dispatch(fetchEmployees({ page: currentPage, pageSize: 5 }));
  }, [currentPage, dispatch]);

  const handleSubmit = async (values) => {
    try {
      await dispatch(addEmployee(values)).unwrap();
      notifications.show({
        title: 'Success',
        message: 'Employee added successfully!',
        color: 'green',
      });
      setIsModalOpen(false);
      form.reset();
    } catch (error) {
      notifications.show({
        title: 'Error',
        message: 'Failed to add employee',
        color: 'red',
      });
    }
  };

  const renderStatus = (status) => {
    const statusLower = status?.toLowerCase() || '';
    let color = 'gray';
    
    if (statusLower === 'permanent') color = 'green';
    else if (statusLower === 'probation') color = 'blue';
    else if (statusLower === 'contract') color = 'yellow';

    return (
      <Badge color={color} variant="light">
        {status}
      </Badge>
    );
  };

  const columns = [
    {
      header: 'Employee Name',
      render: (row) => (
        <Group wrap="nowrap">
          <Avatar color={row.color} radius="md">{row.initials}</Avatar>
          <div className="text-left">
            <Text fw={600} size="sm" lh={1.2}>{row.name}</Text>
            <Text size="xs" c="dimmed">{row.email}</Text>
          </div>
        </Group>
      )
    },
    { header: 'Employee ID', accessor: 'id', className: 'text-gray-500 font-medium' },
    { header: 'Department', accessor: 'department' },
    { header: 'Position', accessor: 'position', className: 'text-gray-500' },
    { header: 'Employment Status', render: (row) => renderStatus(row.status) },
    { header: 'TIN Number', render: (row) => <Text size="sm" ff="monospace" c="dimmed">{row.tin}</Text>, className: 'text-right' },
    {
      header: 'Actions',
      render: () => (
        <Group gap={4} justify="flex-end" wrap="nowrap">
          <ActionIcon variant="subtle" color="blue"><IconEdit size={16} /></ActionIcon>
          <ActionIcon variant="subtle" color="green"><IconEye size={16} /></ActionIcon>
        </Group>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <Modal opened={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Employee" centered>
        <form onSubmit={form.onSubmit(handleSubmit)} className="space-y-4">
          <TextInput
            withAsterisk
            label="Full Name"
            placeholder="John Doe"
            {...form.getInputProps('name')}
          />
          <TextInput
            withAsterisk
            label="Email"
            placeholder="john.doe@winssas.et"
            {...form.getInputProps('email')}
          />
          <Select
            label="Department"
            withAsterisk
            data={['Human Resources', 'Finance', 'Engineering', 'Operations', 'IT Systems', 'Logistics']}
            {...form.getInputProps('department')}
          />
          <TextInput
            withAsterisk
            label="Position"
            placeholder="e.g. Senior Developer"
            {...form.getInputProps('position')}
          />
          <Select
            label="Employment Status"
            data={['Permanent', 'Probation', 'Contract']}
            {...form.getInputProps('status')}
          />
          <TextInput
            label="TIN Number"
            placeholder="10-digit TIN"
            {...form.getInputProps('tin')}
          />
          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={status === 'loading'}>Save Employee</Button>
          </Group>
        </form>
      </Modal>

      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Employee Directory</Title>
          <Text className="text-gray-500">Manage and view all employee records across all Ethiopian branches.</Text>
        </div>
        <Button color="dark" leftSection={<IconUserPlus size={16} />} onClick={() => setIsModalOpen(true)}>
          Add New Employee
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <Text size="sm" fw={700} c="dimmed">Total Staff</Text>
            <ThemeIcon size="lg" radius="md" variant="light" color="blue">
              <IconUsers size={20} />
            </ThemeIcon>
          </Group>
        <Title order={3}>{totalCount}</Title>
          <Group gap={4} mt="sm">
            <TrendingUp size={14} className="text-emerald-600" />
            <Text size="xs" fw={600} c="green">+12% from last month</Text>
          </Group>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <Text size="sm" fw={700} c="dimmed">Permanent</Text>
            <ThemeIcon size="lg" radius="md" variant="light" color="green">
              <IconShieldCheck size={20} />
            </ThemeIcon>
          </Group>
          <Title order={3}>{employees.filter(e => e.status === 'Permanent').length}</Title>
          <Text size="xs" fw={500} c="dimmed" mt="sm">{Math.round((employees.filter(e => e.status === 'Permanent').length / (employees.length || 1)) * 100)}% of workforce</Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <Text size="sm" fw={700} c="dimmed">On Probation</Text>
            <ThemeIcon size="lg" radius="md" variant="light" color="yellow">
              <Hourglass size={20} />
            </ThemeIcon>
          </Group>
          <Title order={3}>{employees.filter(e => e.status === 'Probation').length}</Title>
          <Text size="xs" fw={500} c="dimmed" mt="sm">Pending review</Text>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <Text size="sm" fw={700} c="dimmed">Contract</Text>
            <ThemeIcon size="lg" radius="md" variant="light" color="grape">
              <FileText size={20} />
            </ThemeIcon>
          </Group>
          <Title order={3}>{employees.filter(e => e.status === 'Contract').length}</Title>
          <Text size="xs" fw={500} c="dimmed" mt="sm">Renewal required: 14</Text>
        </Card>
      </div>

      <Group justify="space-between" align="flex-end" mb="sm">
        <Group align="flex-end" gap="md">
          <Select label={<Text size="xs" fw={700} tt="uppercase" c="dimmed">Branch Location</Text>} defaultValue="All Branches" data={['All Branches']} />
          <Select label={<Text size="xs" fw={700} tt="uppercase" c="dimmed">Department</Text>} defaultValue="All Departments" data={['All Departments']} />
          <Select label={<Text size="xs" fw={700} tt="uppercase" c="dimmed">Status</Text>} defaultValue="Any Status" data={['Any Status']} />
        </Group>
        
        <Group gap="sm">
          <Button variant="default" leftSection={<IconSearch size={16} />}>Clear Filters</Button>
          <Button variant="default" leftSection={<IconDownload size={16} />}>Export Excel</Button>
        </Group>
      </Group>

      <DataTable 
        columns={columns}
        data={employees}
        rowKey={(row) => row.id}
        page={currentPage}
        onPageChange={(p) => dispatch({ type: 'employees/setPage', payload: p })}
        totalCount={totalCount}
        pageSize={5}
        isLoading={status === 'loading'}
      />
    </div>
  );
}
