import React, { useState, useMemo } from 'react';
import { toast } from 'react-toastify';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { Select, Button } from 'components/forms';

// ── Types ─────────────────────────────────────────────────────────────────────
type Frequency = 'daily' | 'weekly' | 'mon_wed';
type Horizon = '2weeks' | '4weeks' | 'current_week' | 'current_month';
type RollingDays = 7 | 14 | 21 | 30 | 45 | 60 | 90;

interface ScopeConfig {
  frequency: Frequency;
  horizon: Horizon;
  rollingDays: RollingDays;
  insightCount: number;
}

interface InsightsConfig {
  personal: ScopeConfig;
  teams: ScopeConfig;
  organization: ScopeConfig;
}

// ── Constants ─────────────────────────────────────────────────────────────────
const STORAGE_KEY = 'insights_settings_v2';

const FREQUENCY_OPTIONS = [
  { label: 'Every day at 8:00',         value: 'daily' },
  { label: 'Every Mon & Wed at 8:00',   value: 'mon_wed' },
  { label: 'Every Mon at 8:00',         value: 'weekly' },
];

const HORIZON_OPTIONS = [
  { label: 'Last and next 4 weeks',   value: '4weeks' },
  { label: 'Last and next 2 weeks',   value: '2weeks' },
  { label: 'Current calendar month',  value: 'current_month' },
  { label: 'Current calendar week',   value: 'current_week' },
];

const ROLLING_OPTIONS: { label: string; value: RollingDays }[] = [
  { label: 'Last 7 days',  value: 7 },
  { label: 'Last 14 days', value: 14 },
  { label: 'Last 21 days', value: 21 },
  { label: 'Last 30 days', value: 30 },
  { label: 'Last 45 days', value: 45 },
  { label: 'Last 60 days', value: 60 },
  { label: 'Last 90 days', value: 90 },
];

const INSIGHT_COUNT_OPTIONS = Array.from({ length: 8 }, (_, i) => ({
  label: String(i + 3),
  value: i + 3,
}));

const DEFAULT_SCOPE: ScopeConfig = {
  frequency:    'weekly',
  horizon:      '4weeks',
  rollingDays:  14,
  insightCount: 5,
};

const DEFAULT_CONFIG: InsightsConfig = {
  personal:     { ...DEFAULT_SCOPE },
  teams:        { ...DEFAULT_SCOPE },
  organization: { ...DEFAULT_SCOPE },
};

const SCOPES: { key: keyof InsightsConfig; label: string; description: string }[] = [
  { key: 'personal',     label: 'Personal',     description: 'Insights about your own meeting patterns and habits' },
  { key: 'teams',        label: 'Teams',        description: 'Insights about your team members and team-level trends' },
  { key: 'organization', label: 'Organization', description: 'Org-wide patterns, cost trends, and cross-team signals' },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function loadConfig(): InsightsConfig {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_CONFIG;
    const parsed = JSON.parse(saved);
    return {
      personal:     { ...DEFAULT_SCOPE, ...parsed.personal },
      teams:        { ...DEFAULT_SCOPE, ...parsed.teams },
      organization: { ...DEFAULT_SCOPE, ...parsed.organization },
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

function configsEqual(a: InsightsConfig, b: InsightsConfig): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

// ── Section component ─────────────────────────────────────────────────────────
const ScopeSection = ({
  label,
  description,
  config,
  onChange,
}: {
  label: string;
  description: string;
  config: ScopeConfig;
  onChange: (patch: Partial<ScopeConfig>) => void;
}) => (
  <div className="flex flex-col gap-4 px-5 py-5">
    <div>
      <p className="text-sm font-medium text-neutral-80 leading-5">{label}</p>
      <p className="t-helper text-neutral-60 mt-0.5">{description}</p>
    </div>

    <div className="flex items-end gap-4 flex-wrap">
      {/* Frequency */}
      <div className="flex flex-col gap-1.5">
        <label className="t-helper text-neutral-50 font-medium">Generation frequency</label>
        <div className="w-[210px]">
          <Select
            options={FREQUENCY_OPTIONS}
            value={FREQUENCY_OPTIONS.find((o) => o.value === config.frequency)}
            onChange={(opt: { value: string }) => onChange({ frequency: opt.value as Frequency })}
          />
        </div>
      </div>

      {/* Horizon */}
      <div className="flex flex-col gap-1.5">
        <label className="t-helper text-neutral-50 font-medium">Data horizon</label>
        <div className="w-[200px]">
          <Select
            options={HORIZON_OPTIONS}
            value={HORIZON_OPTIONS.find((o) => o.value === config.horizon)}
            onChange={(opt: { value: string }) => onChange({ horizon: opt.value as Horizon })}
          />
        </div>
      </div>

    </div>
  </div>
);

// ── Page ──────────────────────────────────────────────────────────────────────
export default function InsightsSettingsPage() {
  const [saved, setSaved] = useState<InsightsConfig>(loadConfig);
  const [config, setConfig] = useState<InsightsConfig>(loadConfig);

  const isDirty = useMemo(() => !configsEqual(config, saved), [config, saved]);

  const update = (scope: keyof InsightsConfig, patch: Partial<ScopeConfig>) => {
    setConfig((prev) => ({ ...prev, [scope]: { ...prev[scope], ...patch } }));
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    setSaved(config);
    toast.success('Insights settings saved');
  };

  const handleCancel = () => {
    setConfig(saved);
  };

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
            {/* Scope sections */}
            <div className="flex flex-col divide-y divide-neutral-25">
              {SCOPES.map((scope) => (
                <ScopeSection
                  key={scope.key}
                  label={scope.label}
                  description={scope.description}
                  config={config[scope.key]}
                  onChange={(patch) => update(scope.key, patch)}
                />
              ))}
            </div>

            {/* Footer — only when dirty */}
            {isDirty && (
              <div className="flex justify-end gap-3 px-5 py-4 border-t border-neutral-25">
                <Button variant="secondary" size="medium" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button variant="primary" size="medium" onClick={handleSave}>
                  Save changes
                </Button>
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
