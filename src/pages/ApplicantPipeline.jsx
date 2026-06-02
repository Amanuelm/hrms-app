import React from 'react';
import { Title, Text, Button, Card, Badge, Group, Avatar, ActionIcon, TextInput, Select } from '@mantine/core';
import { IconSearch, IconFilter, IconUserPlus, IconNotes, IconCalendar, IconCheck } from '../components/Icons';
import { MoreHorizontal, Video, Clock, FileText } from 'lucide-react';

const columns = [
  {
    id: 'new',
    title: 'New Applications',
    count: 12,
    color: 'blue',
    cards: [
      {
        name: 'Selamawit Tadesse',
        role: 'Senior Software Engineer',
        source: 'LinkedIn',
        sourceColor: 'blue',
        time: '2 days ago',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfkIwCHirvQ_4F3w2FPaqrxZiAA1J4hb70Gu4MI3dIV52ELtw5oQYP6KHi6SVeEGtp85Fa0DdEbiC_v5K1syCAvka1Yw89OnfgMTFJaQfZdZ0ozjSjIL6mSA7n5KsV3bbUP1lK15Qxsc7dUmmhdfOpFUCTevSJBn6w0R8i2tmRGtqULVO78TsxqHmq0aqy_1Xi1Vlmv6B4FOwTJMqTlVB6vO_OY5ssW02scvsl_to30mwtNcbHx7xOO3DjOXa6z5LPhpGalDxQA4sL',
        initials: null,
        assigned: 'JD',
      },
      {
        name: 'Mulugeta Tesfaye',
        role: 'Accountant II',
        source: 'Referral',
        sourceColor: 'green',
        time: '3 days ago',
        img: null,
        initials: 'MT',
        assigned: null,
      },
    ],
  },
  {
    id: 'screening',
    title: 'Screening',
    count: 8,
    color: 'yellow',
    cards: [
      {
        name: 'Dawit Hailu',
        role: 'Product Manager',
        source: 'Website',
        sourceColor: 'grape',
        time: null,
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBL5BlQMjFe3rBsK_7IWrOAa3G8e2lPs9WqwVqhrB3ki-DZS-2geRRg_mkPgKHby6VuVNg2bXnRCOd8hW8WHUtoNCEvsHhHSFcUnsYr3uFGYItgAZURT2iaJ1c3Tkuhrrd-L7-tHjJzDRuL1KTJaQMpSFqHMmMMAlw_m_0xTisDMwNlXodelrOkER0uu-M6C3Uih7_RN1QAqyEA4cdPKigOec-BpQf4tIBvcy9cmxsZyKnMONWEsbu3bKHvRynEe4YKaxRAoJgRrO0T',
        initials: null,
        badge: { text: 'CV Pass', color: 'green' },
      },
    ],
  },
  {
    id: 'interview',
    title: 'Interview',
    count: 5,
    color: 'indigo',
    cards: [
      {
        name: 'Tsion Gebre',
        role: 'HR Specialist',
        source: 'LinkedIn',
        sourceColor: 'blue',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRpe7B2JKPuA4IGhXGASMjG8qiiBp4CPAz4mnHac4bRSc7FALaWmBZYnuv42_8_Kzd_uRsEBdV4EULnKkBZlUptsF8_SHySRos_tK1QS909OIDj-yxsHCodAC9hKkKQ5FnLySS4O1CIiDul8mDszyn-IGvsv-l3F5XFUXtWY-n_vpJPbz-lo1CPKfxwWPv8fsA7auf6SE60TT8HciQ4_byDSa4UNuqyYsfPbnM9DJxwMnemF2ah4806LoUvktcIjkhLkqPv_FN9goJ',
        initials: null,
        interviewTime: 'Today at 2:00 PM',
        interviewStep: 'Interview 2/3',
        hasVideo: true,
      },
    ],
  },
  {
    id: 'offer',
    title: 'Offer Stage',
    count: 2,
    color: 'teal',
    cards: [
      {
        name: 'Yonas Kassahun',
        role: 'Technical Architect',
        source: 'Referral',
        sourceColor: 'green',
        img: null,
        initials: 'YK',
        offerSent: true,
        salary: 'ETB 85k/mo',
      },
    ],
  },
  {
    id: 'hired',
    title: 'Hired',
    count: 48,
    color: 'green',
    cards: [
      {
        name: 'Hanna Kebede',
        role: 'UI/UX Designer',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnzkWlYXdxsw6Ty5chlIqCJwAy8qkh0PfyQaAT1kB9FyEv541mzaTSGR5gcX1ioF5RFSEKKEki6uW84GtafuzDfl8XwsARpvdu7wmrx_dlMDYpn2uxhMB5KX7C32-vqKIQBVGP4tEcG6HYctQcgvSq0ffnAoj3EVE5fXlMNVSCXpI-s_jVZrPXZ9y4XIB1otIZu575X95pdV_HTv-JU-FnD0cM3df5kElel9hsxlC2MkQRzLSlyPIlbu5grAB5BDQFUhOpfSQclHpN',
        initials: null,
        joinDate: 'Joined Jan 12, 2024',
        onboarded: true,
      },
    ],
  },
];

export default function ApplicantPipeline() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card withBorder shadow="sm" radius="md" className="p-6">
        <Group justify="space-between">
          <Title order={2} className="font-bold text-gray-800">Recruitment Pipeline</Title>
          <TextInput 
            placeholder="Search candidates..." 
            leftSection={<IconSearch size={16} />}
            radius="xl"
            w={250}
          />
        </Group>

        {/* Controls */}
        <Group justify="space-between" mt="lg" align="flex-end">
          <Group gap="md">
            <Select 
              label={<Text size="xs" fw={700} tt="uppercase" c="dimmed">Department</Text>}
              defaultValue="All Departments"
              data={['All Departments', 'Engineering', 'Finance']}
            />
            <Select 
              label={<Text size="xs" fw={700} tt="uppercase" c="dimmed">Job Opening</Text>}
              defaultValue="All Openings"
              data={['All Openings', 'Senior Software Engineer', 'HR Specialist']}
            />
            <Button variant="default" leftSection={<IconFilter size={16} />}>
              More Filters
            </Button>
          </Group>
          <Button color="dark" leftSection={<IconUserPlus size={16} />}>
            Add Candidate
          </Button>
        </Group>
      </Card>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4" style={{ scrollbarWidth: 'thin' }}>
        {columns.map((col) => (
          <div key={col.id} className="min-w-[280px] max-w-[320px] flex-1 flex flex-col">
            {/* Column Header */}
            <Group justify="space-between" mb="md" px={4}>
              <Group gap="xs">
                <Text size="sm" fw={700}>{col.title}</Text>
                <Badge color={col.color} variant="filled" size="sm">{col.count}</Badge>
              </Group>
              <ActionIcon variant="subtle" color="gray">
                <MoreHorizontal size={16} />
              </ActionIcon>
            </Group>

            {/* Cards */}
            <div className="space-y-3">
              {col.cards.map((card, i) => (
                <Card key={i} withBorder shadow="xs" radius="md" className="p-4 cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden group">
                  {card.hasVideo && (
                    <div className="absolute top-0 right-0 w-12 h-12 bg-blue-50 rounded-bl-2xl flex items-start justify-end p-2">
                      <Video size={16} className="text-blue-300" />
                    </div>
                  )}

                  {/* Avatar & Source */}
                  <Group justify="space-between" align="flex-start" mb="sm">
                    {card.img ? (
                      <Avatar src={card.img} radius="xl" size="md" />
                    ) : (
                      <Avatar color="blue" radius="xl" size="md">{card.initials}</Avatar>
                    )}
                    <Group gap="xs">
                      {card.source && (
                        <Badge color={card.sourceColor} variant="light" size="xs">{card.source}</Badge>
                      )}
                      {card.onboarded && (
                        <IconCheck size={18} className="text-emerald-500" />
                      )}
                    </Group>
                  </Group>

                  {/* Name & Role */}
                  <Text fw={700} size="sm" lh={1.2}>{card.name}</Text>
                  <Text size="xs" c="dimmed" mt={2} mb="md">{card.role}</Text>

                  {/* Footer */}
                  <Group justify="space-between" align="center">
                    {card.time && (
                      <Group gap={4} c="dimmed">
                        <IconCalendar size={12} />
                        <Text size="11px">{card.time}</Text>
                      </Group>
                    )}
                    {card.assigned && (
                      <Avatar size={24} radius="xl" color="gray" style={{ fontSize: '10px' }}>{card.assigned}</Avatar>
                    )}
                    {card.badge && (
                      <Badge color={card.badge.color} variant="light" size="xs" leftSection={<IconCheck size={10} />}>
                        {card.badge.text}
                      </Badge>
                    )}
                    {card.interviewTime && (
                      <div className="w-full space-y-2">
                        <Group gap={4} c="red" fw={700}>
                          <Clock size={12} />
                          <Text size="11px">{card.interviewTime}</Text>
                        </Group>
                        <Group justify="space-between">
                          <Text size="11px" c="dimmed">{card.interviewStep}</Text>
                          <Group gap={2}>
                            <div className="w-5 h-5 rounded-full bg-gray-300"></div>
                            <div className="w-5 h-5 rounded-full bg-gray-400"></div>
                          </Group>
                        </Group>
                      </div>
                    )}
                    {card.offerSent && (
                      <>
                        <Group gap={4} c="teal" fw={700}>
                          <FileText size={12} />
                          <Text size="11px">Offer Sent</Text>
                        </Group>
                        <Text size="xs" c="dimmed">{card.salary}</Text>
                      </>
                    )}
                    {card.joinDate && (
                      <>
                        <Text size="11px" c="dimmed">{card.joinDate}</Text>
                        {card.onboarded && (
                          <Badge color="green" variant="light" size="xs">Onboarded</Badge>
                        )}
                      </>
                    )}
                  </Group>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
