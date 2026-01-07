import { AmplitudeEvent } from 'components/navigation/Sidebar/types';

const AMPLITUDE_EVENT_NAMES = {
  ANALYTICS_OPENED: 'Analytics - Opened',
  SETTINGS_MEMBERS_SCREEN_OPENED: 'Settings Members - Screen Opened',
  SETTINGS_MEMBERS_DETAILS: 'Settings Members - Details',
  SETTINGS_TEAM_SCREEN_OPENED: 'Settings Team - Screen Opened',
  SETTINGS_MEETINGS_COSTS_SCREEN_OPENED:
    'Settings Meetings Costs - Screen Opened',
  SETTINGS_PROFILE_SCREEN_OPENED: 'Settings Profile - Screen Opened',
  TIME_BLOCKING_ACTION: 'Time Blocking - Action',
  AGENDA_READINESS_ADD_AGENDA_OPENED: 'Agenda Readiness - Add Agenda Opened',
  AGENDA_READINESS_REQUEST_AGENDA_CLICKED:
    'Agenda Readiness - Request Agenda Clicked',
  AGENDA_READINESS_ADD_AGENDA_ACTION: 'Agenda Readiness - Add Agenda Action',
  ANALYTICS_FILTERS_ENGAGED: 'Analytics - Filters Engaged',
  TIME_BLOCKING_OPENED: 'Time Blocking - Opened',
  SETTINGS_TEAM_NEW_TEAM_CREATED: 'Settings Team - New Team Created',
  SETTINGS_INVITE_REQUEST_SENT: 'Settings Invite - Request Sent',
  SETTINGS_TEAM_EDITED: 'Settings Team - Edited',
  SETTINGS_MEETINGS_COSTS_EDITED: 'Settings Meetings Costs - Edited',
};

const AMPLITUDE_EVENTS = {
  ANALYTICS_OPENED_SIDEBAR_HOME: {
    eventName: AMPLITUDE_EVENT_NAMES.ANALYTICS_OPENED,
    eventProperties: { Source: 'Sidebar', Type: 'Home' },
  },
  ANALYTICS_OPENED_PRODUCT_LAUNCH_HOME: {
    eventName: AMPLITUDE_EVENT_NAMES.ANALYTICS_OPENED,
    eventProperties: { Source: 'Product Launch', Type: 'Home' },
  },
  ANALYTICS_OPENED_ORGANIZATION: {
    eventName: AMPLITUDE_EVENT_NAMES.ANALYTICS_OPENED,
    eventProperties: { Source: 'Sidebar', Type: 'Organization' },
  },
  ANALYTICS_OPENED_SIDEBAR_MEMBERS: {
    eventName: AMPLITUDE_EVENT_NAMES.ANALYTICS_OPENED,
    eventProperties: { Source: 'Sidebar', Type: 'Members' },
  },
  ANALYTICS_OPENED_HOMEPAGE_MEMBERS: {
    eventName: AMPLITUDE_EVENT_NAMES.ANALYTICS_OPENED,
    eventProperties: { Source: 'Home Page', Type: 'Members' },
  },
  SETTINGS_MEMBERS_SCREEN_OPENED_SETTINGS_LAUNCH: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_MEMBERS_SCREEN_OPENED,
    eventProperties: { Source: 'Settings Launch' },
  },
  SETTINGS_MEMBERS_SCREEN_OPENED_INTENTIONAL: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_MEMBERS_SCREEN_OPENED,
    eventProperties: { Source: 'Intentional' },
  },
  SETTINGS_TEAM_SCREEN_OPENED: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_TEAM_SCREEN_OPENED,
  },
  SETTINGS_MEETINGS_COSTS_SCREEN_OPENED: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_MEETINGS_COSTS_SCREEN_OPENED,
  },
  SETTINGS_PROFILE_SCREEN_OPENED: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_PROFILE_SCREEN_OPENED,
  },
  SETTINGS_MEMBERS_DETAILS_RESEND_INVITE: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_MEMBERS_DETAILS,
    eventProperties: {
      Action: 'Resend invite',
    },
  },
  SETTINGS_MEMBERS_DETAILS_SEE_DETAILS: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_MEMBERS_DETAILS,
    eventProperties: {
      Action: 'See details',
    },
  },
  SETTINGS_MEMBERS_DETAILS_DELETE: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_MEMBERS_DETAILS,
    eventProperties: {
      Action: 'Delete',
    },
  },
  AGENDA_READINESS_ADD_AGENDA_ACTION_CANCELLED: {
    eventName: AMPLITUDE_EVENT_NAMES.AGENDA_READINESS_ADD_AGENDA_ACTION,
    eventProperties: {
      Result: 'Cancelled',
    },
  },
  AGENDA_READINESS_ADD_AGENDA_ACTION_ADDED: {
    eventName: AMPLITUDE_EVENT_NAMES.AGENDA_READINESS_ADD_AGENDA_ACTION,
    eventProperties: {
      Result: 'Added',
    },
  },
  TIME_BLOCKING_OPENED: {
    eventName: AMPLITUDE_EVENT_NAMES.TIME_BLOCKING_OPENED,
  },
  SETTINGS_MEETINGS_COSTS_EDITED_DEACTIVATED: {
    eventName: AMPLITUDE_EVENT_NAMES.SETTINGS_MEETINGS_COSTS_EDITED,
    eventProperties: {
      Action: 'Deactivated',
      Currency: '',
      'Cost Period': '',
      'Wage Type': '',
    },
  },
} as const satisfies Record<string, AmplitudeEvent>;

export { AMPLITUDE_EVENT_NAMES, AMPLITUDE_EVENTS };
