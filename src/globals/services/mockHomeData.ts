import { startOfWeek, addDays } from 'date-fns';
import { Member } from 'globals/types/Member';
import { Meeting, TimeSlot } from './homeService';

const generateRandomCountOfMembers = (): Member[] => {
  const memberCount = Math.floor(Math.random() * 40) + 1;
  const members: Member[] = [];

  for (let i = 0; i < memberCount; i++) {
    const firstName = 'Demian';
    const lastName = 'Peretiatko';
    const department = 'Design';

    members.push({
      id: i + 1,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      photo_url: null,
      department,
      teams: [],
      cost: null,
      status: 'active',
    });
  }

  return members;
};

export const generateMeetings = (
  currentWeekCount: number,
  nextWeekCount: number,
): Meeting[] => {
  const meetings: Meeting[] = [];
  const now = new Date();

  const currentWeekStart = startOfWeek(now, { weekStartsOn: 1 });
  const nextWeekStart = addDays(currentWeekStart, 7);

  const meetingTemplates = [
    { name: 'Team Standup', duration: 15, hour: 9 },
    { name: 'Project Review', duration: 60, hour: 14 },
    { name: 'Client Call', duration: 60, hour: 10 },
    { name: 'Sprint Planning', duration: 120, hour: 13 },
    { name: 'Code Review', duration: 30, hour: 16 },
    { name: 'Weekly Sync', duration: 45, hour: 11 },
  ];

  const members = generateRandomCountOfMembers();
  const agendaStatuses: ('none' | 'requested')[] = ['none', 'requested'];

  let meetingId = 1;

  const createMeetingsForWeek = (
    weekStart: Date,
    meetingCount: number,
    startId: number,
  ): Meeting[] => {
    const weekMeetings: Meeting[] = [];

    for (let i = 0; i < meetingCount; i++) {
      const template = meetingTemplates[i % meetingTemplates.length];
      const meetingDate = addDays(weekStart, i % 7);

      const startTime = new Date(meetingDate);
      startTime.setHours(template.hour, 0, 0, 0);

      const endTime = new Date(startTime);
      endTime.setMinutes(endTime.getMinutes() + template.duration);

      const meetingMemberCount = Math.floor(Math.random() * 40) + 2;
      const meetingMembers = members.slice(
        0,
        Math.min(meetingMemberCount, members.length),
      );
      const organizer =
        meetingMembers[Math.floor(Math.random() * meetingMembers.length)];

      weekMeetings.push({
        id: startId + i,
        name: template.name,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        date: meetingDate.toISOString(),
        members: meetingMembers,
        organizer,
        agendaStatus: agendaStatuses[i % agendaStatuses.length],
      });
    }

    return weekMeetings;
  };

  meetings.push(
    ...createMeetingsForWeek(currentWeekStart, currentWeekCount, meetingId),
  );
  meetingId += currentWeekCount;

  meetings.push(
    ...createMeetingsForWeek(nextWeekStart, nextWeekCount, meetingId),
  );

  return meetings;
};

export const generateTimeSlots = (slotCount: number): TimeSlot[] => {
  const timeSlots: TimeSlot[] = [];
  const now = new Date();
  const currentWeekStart = startOfWeek(now, { weekStartsOn: 1 });
  const nextWeekStart = addDays(currentWeekStart, 7);

  const slotTemplates = [
    { hour: 9, minute: 0, duration: 90 },
    { hour: 10, minute: 30, duration: 60 },
    { hour: 11, minute: 30, duration: 90 },
    { hour: 14, minute: 0, duration: 60 },
    { hour: 15, minute: 30, duration: 60 },
    { hour: 16, minute: 30, duration: 90 },
  ];

  const createSlotsForWeek = (
    weekStart: Date,
    slotsPerWeek: number,
    startId: number,
  ): TimeSlot[] => {
    const weekSlots: TimeSlot[] = [];

    for (let i = 0; i < slotsPerWeek; i++) {
      const dayOffset = i % 7;
      const templateIndex = i % slotTemplates.length;
      const template = slotTemplates[templateIndex];

      const slotDate = addDays(weekStart, dayOffset);

      const startTime = new Date(slotDate);
      startTime.setHours(template.hour, template.minute, 0, 0);

      const endTime = new Date(startTime);
      endTime.setMinutes(endTime.getMinutes() + template.duration);

      weekSlots.push({
        id: startId + i,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        date: slotDate.toISOString(),
        duration: template.duration,
      });
    }

    return weekSlots;
  };

  const currentWeekSlots = Math.ceil(slotCount / 2);
  const nextWeekSlots = slotCount - currentWeekSlots;

  timeSlots.push(...createSlotsForWeek(currentWeekStart, currentWeekSlots, 1));

  timeSlots.push(
    ...createSlotsForWeek(nextWeekStart, nextWeekSlots, currentWeekSlots + 1),
  );

  return timeSlots;
};
