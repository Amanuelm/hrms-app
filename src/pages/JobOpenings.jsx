import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Title, Text, Button, Card, Badge, Group, ActionIcon, ThemeIcon, Modal, TextInput, Select } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { fetchJobs, addJob } from '../store/slices/jobSlice';
import DataTable from '../components/DataTable';
import { IconPlus, IconUsers, IconAlertCircle, IconMapPin } from '../components/Icons';
import { TrendingUp, Clock, Briefcase, MoreVertical } from 'lucide-react';

export default function JobOpenings() {
  const dispatch = useDispatch();
  const { list: jobs, totalCount, currentPage, status } = useSelector((state) => state.jobs);
  
  const [isModalOpen, setIsModalOpen] = useState(false);

  const form = useForm({
    initialValues: {
      title: '',
      department: '',
      location: '',
      status: 'Open',
    },
    validate: {
      title: (value) => (value.length < 3 ? 'Title must have at least 3 letters' : null),
      department: (value) => (value.length === 0 ? 'Department is required' : null),
      location: (value) => (value.length === 0 ? 'Location is required' : null),
    },
  });

  useEffect(() => {
    dispatch(fetchJobs({ page: currentPage, pageSize: 10 }));
  }, [currentPage, dispatch]);

  const handleSubmit = async (values) => {
    try {
      await dispatch(addJob(values)).unwrap();
      notifications.show({
        title: 'Success',
        message: 'Job posting created successfully!',
        color: 'green',
      });
      setIsModalOpen(false);
      form.reset();
    } catch (error) {
      notifications.show({
        title: 'Error',
        message: 'Failed to create job posting',
        color: 'red',
      });
    }
  };

  const renderStatus = (status) => {
    const statusLower = status?.toLowerCase() || '';
    let color = 'gray';

    if (statusLower === 'open') {
      color = 'green';
    } else if (statusLower === 'closed') {
      color = 'red';
    } else if (statusLower === 'draft') {
      color = 'yellow';
    }

    return (
      <Badge color={color} variant="dot">
        {status}
      </Badge>
    );
  };

  const columns = [
    {
      header: 'Job Title',
      render: (row) => (
        <div className="text-left">
          <Text fw={600} c="blue.6" className="hover:underline cursor-pointer">{row.title}</Text>
          <Text size="xs" c="dimmed">{row.id}</Text>
        </div>
      )
    },
    {
      header: 'Department',
      accessor: 'department',
      className: 'text-left'
    },
    {
      header: 'Location',
      render: (row) => (
        <Group gap={4} wrap="nowrap" c="dimmed">
          <IconMapPin size={16} />
          <Text size="sm">{row.location}</Text>
        </Group>
      )
    },
    {
      header: 'Status',
      render: (row) => renderStatus(row.status),
    },
    {
      header: 'Applicants',
      render: (row) => (
        <div className="text-right">
          <Text size="md" fw={600}>{row.applicants}</Text>
          {row.newApplicants > 0 && <Text size="10px" c="teal" fw={600}>{row.newApplicants} new today</Text>}
          {row.isFilled && <Text size="10px" c="blue" fw={600}>Position Filled</Text>}
        </div>
      )
    },
    {
      header: 'Date Posted',
      accessor: 'datePosted',
    },
    {
      header: 'Action',
      render: () => (
        <ActionIcon variant="subtle" color="gray">
          <MoreVertical size={18} />
        </ActionIcon>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <Modal opened={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Job Posting" centered>
        <form onSubmit={form.onSubmit(handleSubmit)} className="space-y-4">
          <TextInput
            withAsterisk
            label="Job Title"
            placeholder="e.g. Senior Product Manager"
            {...form.getInputProps('title')}
          />
          <Select
            label="Department"
            withAsterisk
            data={['Human Resources', 'Finance', 'IT Engineering', 'Operations', 'Legal & Compliance']}
            {...form.getInputProps('department')}
          />
          <Select
            label="Location"
            withAsterisk
            data={['Addis Ababa, ET', 'Bishoftu, ET', 'Remote']}
            {...form.getInputProps('location')}
          />
          <Select
            label="Status"
            data={['Open', 'Draft', 'Closed']}
            {...form.getInputProps('status')}
          />
          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={status === 'loading'}>Publish Job</Button>
          </Group>
        </form>
      </Modal>

      <div className="flex justify-between items-start mb-6">
        <div>
          <Title order={2} className="font-bold text-gray-800">Recruitment</Title>
          <Text className="text-gray-500">Manage active job openings and track applicant pipelines.</Text>
        </div>
        <Button color="dark" leftSection={<IconPlus size={16} />} onClick={() => setIsModalOpen(true)}>
          Create Job Posting
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <ThemeIcon size="lg" radius="md" variant="light" color="blue">
              <Briefcase size={20} />
            </ThemeIcon>
            <Badge color="green" variant="light" leftSection={<TrendingUp size={10} />}>12%</Badge>
          </Group>
          <Text size="sm" fw={600} c="dimmed">Active Postings</Text>
          <Title order={3}>{jobs.filter(j => j.status === 'Open').length}</Title>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <ThemeIcon size="lg" radius="md" variant="light" color="indigo">
              <IconUsers size={20} />
            </ThemeIcon>
          </Group>
          <Text size="sm" fw={600} c="dimmed">Total Applicants</Text>
          <Title order={3}>{jobs.reduce((acc, curr) => acc + (curr.applicants || 0), 0)}</Title>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <ThemeIcon size="lg" radius="md" variant="light" color="teal">
              <Clock size={20} />
            </ThemeIcon>
          </Group>
          <Text size="sm" fw={600} c="dimmed">Avg. Time to Hire</Text>
          <Title order={3}>18 Days</Title>
        </Card>

        <Card withBorder shadow="sm" radius="md" className="p-6">
          <Group justify="space-between" mb="sm">
            <ThemeIcon size="lg" radius="md" variant="light" color="red">
              <IconAlertCircle size={20} />
            </ThemeIcon>
          </Group>
          <Text size="sm" fw={600} c="dimmed">Urgent Hires</Text>
          <Title order={3}>5</Title>
        </Card>
      </div>

      <Group justify="space-between" align="flex-end" mb="sm">
        <Title order={4}>Job Openings</Title>
        <Group gap={0}>
          <Button variant="default" size="xs" style={{ borderRight: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0 }}>All Jobs</Button>
          <Button variant="outline" size="xs" color="gray" style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}>Archived</Button>
        </Group>
      </Group>

      <DataTable 
        columns={columns}
        data={jobs}
        rowKey={(row) => row.id}
        page={currentPage}
        onPageChange={(p) => dispatch({ type: 'jobs/setPage', payload: p })}
        totalCount={totalCount}
        pageSize={10}
        isLoading={status === 'loading'}
      />
    </div>
  );
}
