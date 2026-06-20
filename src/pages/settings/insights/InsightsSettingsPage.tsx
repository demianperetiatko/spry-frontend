import React, { useState, useMemo, useEffect } from 'react';
import { toast } from 'react-toastify';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { Select, Button } from 'components/forms';
import { useInsightSettings, useUpdateInsightTabSettings } from 'globals/hooks/useInsightSettings';
import { InsightTabSettingsRaw } from 'globals/services/insightsService';

// ── Options aligned with backend enums ────────────────────────────────────────
const FREQUENCY_OPTIONS = [
  { label: 'Every Mon at 8:00',       value: 'weekly_monday_8' },
  { label: 'Every Mon & Wed at 8:00', value: 'mon_wed_8' },
  { label: 'Every day at 8:00',       value: 'daily_8' },
];

// Згруповано — react-select рендерить border-b між групами як роздільники
const HORIZON_GROUPS = [
  {
    label: '',
    options: [
      { label: 'Last and next 4 weeks', value: 'last_and_next_4_weeks' },
      { label: 'Last and next 2 weeks', value: 'last_and_next_2_weeks' },
    ],
  },
  {
    label: '',
    options: [
      { label: 'Current month', value: 'current_month' },
      { label: 'Current week',  value: 'current_week' },
    ],
  },
  {
    label: '',
    options: [
      { label: 'Last 3m', value: 'last_3m' },
      { label: 'Last 6m', value: 'last_6m' },
    ],
  },
  {
    label: '',
    options: [
      { label: 'Next 3m', value: 'next_3m' },
      { label: 'Next 6m', value: 'next_6m' },
    ],
  },
];

const HORIZON_OPTIONS = HORIZON_GROUPS.flatMap((g) => g.options);

const DEFAULT_FREQUENCY = 'weekly_monday_8';
const DEFAULT_HORIZON = 'last_and_next_4_weeks';

const SCOPES = [
  { key: 'personal',     label: 'Personal',     description: 'Insights about your own meeting patterns and habits' },
  { key: 'teams',        label: 'Teams',        description: 'Insights about your team members and team-level trends' },
  { key: 'organization', label: 'Organization', description: 'Org-wide patterns, cost trends, and cross-team signals' },
] as const;

type Tab = typeof SCOPES[number]['key'];

type LocalConfig = Record<Tab, { generation_frequency: string; data_horizon: string }>;

function settingsToLocal(data: InsightTabSettingsRaw[]): LocalConfig {
  const defaults: LocalConfig = {
    personal:     { generation_frequency: DEFAULT_FREQUENCY, data_horizon: DEFAULT_HORIZON },
    teams:        { generation_frequency: DEFAULT_FREQUENCY, data_horizon: DEFAULT_HORIZON },
    organization: { generation_frequency: DEFAULT_FREQUENCY, data_horizon: DEFAULT_HORIZON },
  };
  for (const item of data) {
    if (item.tab in defaults) {
      defaults[item.tab as Tab] = {
        generation_frequency: item.generation_frequency,
        data_horizon: item.data_horizon,
      };
    }
  }
  return defaults;
}

// ── Section ───────────────────────────────────────────────────────────────────
const ScopeSection = ({
  label,
  description,
  frequency,
  horizon,
  onChange,
}: {
  label: string;
  description: string;
  frequency: string;
  horizon: string;
  onChange: (patch: { generation_frequency?: string; data_horizon?: string }) => void;
}) => (
  <div className="flex flex-col gap-4 py-5">
    <div>
      <p className="text-sm font-medium text-neutral-80 leading-5">{label}</p>
      <p className="t-helper text-neutral-60 mt-0.5">{description}</p>
    </div>
    <div className="flex items-end gap-4 flex-wrap">
      <div className="flex flex-col gap-1.5">
        <label className="t-helper text-neutral-50 font-medium">Generation frequency</label>
        <div className="w-[210px]">
          <Select
            options={FREQUENCY_OPTIONS}
            value={FREQUENCY_OPTIONS.find((o) => o.value === frequency)}
            onChange={(opt: any) => onChange({ generation_frequency: opt.value })}
            menuPlacement="auto"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="t-helper text-neutral-50 font-medium">Data horizon</label>
        <div className="w-[210px]">
          <Select
            options={HORIZON_GROUPS}
            value={HORIZON_OPTIONS.find((o) => o.value === horizon)}
            onChange={(opt: any) => onChange({ data_horizon: opt.value })}
            components={{ GroupHeading: () => null }}
            maxMenuHeight={280}
            scrollThreshold={6}
            menuPlacement="auto"
            styles={{
              // react-select computes a space-aware maxHeight (capped at 280);
              // use it so the menu shrinks to fit instead of overflowing
              menuList: (base: any, state: any) => ({
                ...base,
                maxHeight: state.maxHeight ?? base.maxHeight,
              }),
            }}
          />
        </div>
      </div>
    </div>
  </div>
);

// ── Page ──────────────────────────────────────────────────────────────────────
export default function InsightsSettingsPage() {
  const { data: serverData } = useInsightSettings();
  const { mutateAsync: updateTab, isPending } = useUpdateInsightTabSettings();

  const serverConfig = useMemo(
    () => (serverData ? settingsToLocal(serverData) : null),
    [serverData],
  );

  const [local, setLocal] = useState<LocalConfig | null>(null);

  useEffect(() => {
    if (serverConfig && !local) setLocal(serverConfig);
  }, [serverConfig]);

  const isDirty = useMemo(
    () => local && serverConfig && JSON.stringify(local) !== JSON.stringify(serverConfig),
    [local, serverConfig],
  );

  const update = (tab: Tab, patch: { generation_frequency?: string; data_horizon?: string }) => {
    setLocal((prev) => prev ? { ...prev, [tab]: { ...prev[tab], ...patch } } : prev);
  };

  const handleSave = async () => {
    if (!local || !serverConfig) return;
    const tabs = Object.keys(local) as Tab[];
    const changed = tabs.filter(
      (t) => JSON.stringify(local[t]) !== JSON.stringify(serverConfig[t]),
    );
    for (const tab of changed) {
      await updateTab({ tab, patch: local[tab] });
    }
    toast.success('Insights settings saved');
  };

  const handleCancel = () => {
    if (serverConfig) setLocal(serverConfig);
  };

  const config = local ?? serverConfig;

  return (
    <>
      <PageHeader title="Insights" />
      <PageContainer>
        <div style={{ width: 'var(--width-container)', margin: '0 auto', padding: '20px' }}>
          <p className="t-body2 text-neutral-60 mb-6 max-w-[560px]">
            Control how often the system analyzes your data and generates new insights.
            Dismissed insights return automatically at the start of the next cycle —
            they re-surface only if the pattern is still present in your data.
          </p>

          <div className="flex flex-col w-full rounded-lg border border-neutral-40 overflow-hidden">
            <div className="flex flex-col divide-y divide-neutral-25 px-5">
              {SCOPES.map((scope) => (
                <ScopeSection
                  key={scope.key}
                  label={scope.label}
                  description={scope.description}
                  frequency={config?.[scope.key]?.generation_frequency ?? 'weekly_monday_8'}
                  horizon={config?.[scope.key]?.data_horizon ?? 'last_2_weeks'}
                  onChange={(patch) => update(scope.key, patch)}
                />
              ))}
            </div>

            {isDirty && (
              <div className="flex justify-end gap-3 px-5 py-4 border-t border-neutral-25">
                <Button variant="secondary" size="medium" onClick={handleCancel} disabled={isPending}>
                  Cancel
                </Button>
                <Button variant="primary" size="medium" onClick={handleSave} disabled={isPending}>
                  {isPending ? 'Saving…' : 'Save changes'}
                </Button>
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
