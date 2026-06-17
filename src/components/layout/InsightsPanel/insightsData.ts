export type InsightStatus = 'positive' | 'attention' | 'negative';
export type InsightTab = 'all' | 'personal' | 'teams' | 'organization';

// Drives icon shape — independent of status (which drives color)
export type InsightIconType =
  | 'trending-up'    // metric is rising
  | 'trending-down'  // metric is falling (positive when the trend is good)
  | 'cost'           // money / cost impact
  | 'focus'          // deep work / focus blocks
  | 'calendar'       // scheduling / recurring cadence
  | 'meeting-size'   // group size / headcount
  | 'balance'        // ratio / workload split
  | 'collab'         // cross-team collaboration
  | 'person'         // single person spotlight
  | 'check';         // habit / practice to keep

export interface InsightPerson {
  name: string;
  initials: string;
  color: string; // bg hex for avatar
  memberId?: number; // real member ID for navigation
  photoUrl?: string | null;
}

export interface Insight {
  id: string;
  tab: Exclude<InsightTab, 'all'>;
  status: InsightStatus;
  iconType: InsightIconType;
  title: string;
  dataSignal: string;
  recommendation: {
    action: string;
    outcome: string;
  };
  persons?: InsightPerson[];
}

export const sampleInsights: Insight[] = [
  // ── Personal ──────────────────────────────────────────────────────────
  {
    id: 'p1',
    tab: 'personal',
    status: 'negative',
    iconType: 'calendar',
    title: 'Half your meetings have no agenda',
    dataSignal: '48% of meetings you organize have no agenda set.',
    recommendation: {
      action: 'Add a one-line agenda to every meeting you book this week',
      outcome: 'sharper discussions and easier no-show decisions for attendees',
    },
  },
  {
    id: 'p2',
    tab: 'personal',
    status: 'negative',
    iconType: 'meeting-size',
    title: 'Most of your meeting time goes to large groups with low return',
    dataSignal: '6+ person meetings make up 22% of total org meeting hours, and you average 7.2 attendees across 23 meetings as organizer.',
    recommendation: {
      action: 'Split your largest recurring meeting into a smaller core group plus an async update',
      outcome: 'same alignment with far less interruption for others',
    },
  },
  {
    id: 'p3',
    tab: 'personal',
    status: 'attention',
    iconType: 'focus',
    title: 'Deep work share is the lowest on the team',
    dataSignal: "Only 18% (10.1h) of your time is deep work, well below the team's 41% average.",
    recommendation: {
      action: 'Block 2–3 recurring focus sessions this week',
      outcome: 'more uninterrupted progress on your own priorities',
    },
  },
  {
    id: 'p4',
    tab: 'personal',
    status: 'attention',
    iconType: 'trending-up',
    title: 'Meeting time keeps climbing',
    dataSignal: "Time on meetings is up 12% to 142.5h org-wide, and you're the top contributor at 68% of work time.",
    recommendation: {
      action: 'Audit your recurring meetings and decline or delegate two that don\'t need you live',
      outcome: 'fewer hours lost to coordination',
    },
  },
  {
    id: 'p5',
    tab: 'personal',
    status: 'positive',
    iconType: 'check',
    title: 'Buffers are well managed',
    dataSignal: 'Buffer time sits at 6% (3.4h), in line with healthy range and trending stable.',
    recommendation: {
      action: 'Keep current scheduling habits',
      outcome: 'low context-switching overhead and more usable time per day',
    },
  },

  // ── Teams ─────────────────────────────────────────────────────────────
  {
    id: 't1',
    tab: 'teams',
    status: 'negative',
    iconType: 'cost',
    title: 'Sprint planning cost is high relative to its cadence',
    dataSignal: 'Sprint planning runs 120 min biweekly with 12 attendees, costing $1,920 per cycle.',
    recommendation: {
      action: 'Trial a 90-minute format or split planning into prep-async + sync-decisions',
      outcome: 'the same output at lower time and cost',
    },
  },
  {
    id: 't2',
    tab: 'teams',
    status: 'negative',
    iconType: 'balance',
    title: "Alex Kim's meeting/deep-work ratio is inverted vs the team",
    dataSignal: "Alex Kim spends 68% of time in meetings vs only 18% in deep work — the opposite of the team's 34%/41% split.",
    recommendation: {
      action: "Rebalance Alex Kim's calendar toward the team's typical pattern over the next two weeks",
      outcome: 'healthier focus time and reduced burnout risk',
    },
    persons: [{ name: 'Alex Kim', initials: 'AK', color: '#4F7BF7' }],
  },
  {
    id: 't3',
    tab: 'teams',
    status: 'attention',
    iconType: 'collab',
    title: 'Cross-team collaboration time is concentrated on your team',
    dataSignal: 'Your team shows 14.2h / $1,704 in cross-team collab — the highest of any team.',
    recommendation: {
      action: 'Check whether this collab time maps to planned project work or ad-hoc pulls',
      outcome: 'clearer boundaries between project time and support time',
    },
  },
  {
    id: 't4',
    tab: 'teams',
    status: 'attention',
    iconType: 'trending-up',
    title: "Jordan Lee's meeting load is climbing fast",
    dataSignal: "Jordan Lee's meeting time is 38.2h (68% of work hours), the highest on the team and rising 15% week-over-week.",
    recommendation: {
      action: "Review which of Jordan Lee's recurring meetings truly need them present",
      outcome: 'more build time, faster delivery, fewer delays',
    },
    persons: [{ name: 'Jordan Lee', initials: 'JL', color: '#9B59B6' }],
  },
  {
    id: 't5',
    tab: 'teams',
    status: 'positive',
    iconType: 'trending-up',
    title: 'Deep work is recovering across the team',
    dataSignal: 'Org-wide deep work rose 7% to 41% (23.0h average), and your team sits above that at 31% (17.4h).',
    recommendation: {
      action: "Share what's working in your team's calendar setup with other team leads",
      outcome: 'the same gains across the org',
    },
  },
  {
    id: 't6',
    tab: 'teams',
    status: 'positive',
    iconType: 'check',
    title: 'Cancellation discipline is solid on key syncs',
    dataSignal: 'Eng standup has a 4% cancellation rate and a key 1:1 sits at 15% — daily rhythm holds up well.',
    recommendation: {
      action: 'Keep protecting the standup slot as-is',
      outcome: 'consistent daily alignment without drift',
    },
  },

  // ── Organization ──────────────────────────────────────────────────────
  {
    id: 'o1',
    tab: 'organization',
    status: 'negative',
    iconType: 'cost',
    title: 'Two recurring meetings drive 78% of total meeting cost',
    dataSignal: 'Two recurring meetings together account for nearly 78% of the $18,400 total meeting cost.',
    recommendation: {
      action: 'Redesign or shorten these two recurring meetings',
      outcome: 'immediate, org-wide cost savings with minimal disruption',
    },
  },
  {
    id: 'o2',
    tab: 'organization',
    status: 'negative',
    iconType: 'person',
    title: "Sam Taylor's meeting pattern signals a scaling risk",
    dataSignal: 'Sam Taylor averages 9.8 attendees and an 88% recurring rate — both the highest in the org.',
    recommendation: {
      action: "Audit Sam Taylor's recurring meetings for size and necessity",
      outcome: 'a repeatable pattern other organizers can follow as headcount grows',
    },
    persons: [{ name: 'Sam Taylor', initials: 'ST', color: '#2ECC71' }],
  },
  {
    id: 'o3',
    tab: 'organization',
    status: 'attention',
    iconType: 'trending-up',
    title: 'Total meeting cost is rising faster than meeting time',
    dataSignal: 'Total meetings cost is up 8% to $18,400 while total time is up 12%, suggesting higher-cost participants are attending more.',
    recommendation: {
      action: 'Review which meetings include senior/high-cost roles that could be represented by one delegate',
      outcome: 'lower coordination cost without losing decision quality',
    },
  },
  {
    id: 'o4',
    tab: 'organization',
    status: 'attention',
    iconType: 'calendar',
    title: 'Recurring meetings dominate the week with volatile peaks',
    dataSignal: 'Recurring meeting hours range from 2.1h to 5.1h per day across the two-week period.',
    recommendation: {
      action: 'Monitor weekly meeting spikes, not just averages',
      outcome: 'earlier detection of workload pressure points',
    },
  },
  {
    id: 'o5',
    tab: 'organization',
    status: 'positive',
    iconType: 'trending-down',
    title: 'Daily meeting time is trending down',
    dataSignal: 'Avg. daily meetings time decreased 5% to 2.3h, even as total cost rose.',
    recommendation: {
      action: 'Identify what changed this period and reinforce it',
      outcome: 'continued reduction in daily meeting load',
    },
  },
  {
    id: 'o6',
    tab: 'organization',
    status: 'positive',
    iconType: 'collab',
    title: 'Most collaboration happens inside teams, not across them',
    dataSignal: '58% of meeting hours (52.1h) are inside-team vs 30% cross-team and 12% external.',
    recommendation: {
      action: 'Maintain this ratio as a healthy baseline',
      outcome: 'efficient internal alignment without excessive cross-team overhead',
    },
  },
];

export function getInsightsByTab(tab: InsightTab): Insight[] {
  const filtered = tab === 'all'
    ? sampleInsights
    : sampleInsights.filter((i) => i.tab === tab);

  const order: Record<InsightStatus, number> = { negative: 0, attention: 1, positive: 2 };
  return [...filtered].sort((a, b) => order[a.status] - order[b.status]);
}
