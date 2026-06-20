import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useIsWide from 'globals/hooks/useIsWide';
import { RiCloseLine, RiLightbulbLine, RiFilterLine, RiMore2Line, RiSettings3Line, RiRefreshLine } from '@remixicon/react';
import { Tooltip } from 'components';
import Avatar from 'components/Avatar/Avatar';
import Checkbox from 'components/forms/Checkbox/Checkbox';
import { cn } from 'globals/utils/cn';
import { useInsights } from 'globals/context/InsightsContext';
import { sampleInsights, InsightTab, InsightStatus, Insight } from './insightsData';
import { useMembers } from 'globals/hooks/useMembers';
import { usePersonalInsights } from 'globals/hooks/usePersonalInsights';
import { useTeamInsights } from 'globals/hooks/useTeamInsights';
import { useOrgInsights } from 'globals/hooks/useOrgInsights';
import InsightCard from './InsightCard';

const HOME_TABS: { label: string; value: InsightTab }[] = [
  { label: 'Personal', value: 'personal' },
  { label: 'Your teams', value: 'teams' },
  { label: 'Organization', value: 'organization' },
];

const ALL_STATUSES: InsightStatus[] = ['negative', 'attention', 'positive'];

const STATUS_META: Record<InsightStatus, { label: string; color: string }> = {
  negative: { label: 'High risk', color: '#D94444' },
  attention: { label: 'Low risk', color: '#C48A1A' },
  positive:  { label: 'Positive', color: '#28A861' },
};

function getRouteScope(pathname: string): Exclude<InsightTab, 'all'> {
  if (pathname.startsWith('/personal-analytics')) return 'personal';
  if (pathname.startsWith('/team-view')) return 'teams';
  if (pathname.startsWith('/organization')) return 'organization';
  return 'personal';
}

// ── Shared panel content ─────────────────────────────────────────────────────
interface PanelContentProps {
  isHome: boolean;
  showClose: boolean;
  isOpen: boolean;
  close: () => void;
  count: number;
  scopeLabel: string | null;
  pathname: string;
}

const PanelContent = ({ isHome, showClose, isOpen, close, count, scopeLabel, pathname }: PanelContentProps) => {
  const [activeTab, setActiveTab] = useState<InsightTab>('personal');
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [ignoredIds, setIgnoredIds] = useState<Set<string>>(new Set());
  const [sessionKey, setSessionKey] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [showIgnored, setShowIgnored] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatingStep, setGeneratingStep] = useState(0);
  // Empty = no filter (show all); non-empty = show only selected
  const [selectedStatuses, setSelectedStatuses] = useState<Set<InsightStatus>>(new Set());
  const settingsRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const { setCount, scopePhotoUrl, scopeIsSelf, scopeTeamId } = useInsights();

  // Real insights from the backend
  const { data: realPersonalInsights } = usePersonalInsights();
  const { data: realTeamInsights } = useTeamInsights(scopeTeamId);
  const { data: realOrgInsights } = useOrgInsights();

  // Load real members to replace mock person data in insights
  const { membersList } = useMembers(true, 0, 50, '', undefined, true);
  const realMembers = (membersList?.data ?? []).filter(
    (m: any) => m.status !== 'pending' && m.name,
  );

  // When viewing someone else, replace second-person pronouns with their first name
  const firstName = scopeLabel ? scopeLabel.replace(/\s*\(You\)/i, '').trim().split(' ')[0] : '';
  function depersonalize(text: string): string {
    if (scopeIsSelf || !firstName) return text;
    return text
      .replace(/\bYou're\b/g, `${firstName} is`)
      .replace(/\byou're\b/g, `${firstName} is`)
      .replace(/\bYou've\b/g, `${firstName} has`)
      .replace(/\byou've\b/g, `${firstName} has`)
      .replace(/\bYour\b/g, `${firstName}'s`)
      .replace(/\byour\b/g, `${firstName}'s`)
      .replace(/\bYou\b/g, firstName)
      .replace(/\byou\b/g, firstName);
  }

  // Enrich insights: replace mock persons with real members (by position)
  const PERSON_COLORS = ['#4F7BF7', '#9B59B6', '#2ECC71', '#E67E22', '#E74C3C'];
  const enrichedSampleInsights: Insight[] = useMemo(() => {
    const personalInsights: Insight[] = realPersonalInsights ?? sampleInsights.filter((i) => i.tab === 'personal');
    const teamInsights: Insight[] = realTeamInsights ?? sampleInsights.filter((i) => i.tab === 'teams');
    const orgInsights: Insight[] = realOrgInsights ?? sampleInsights.filter((i) => i.tab === 'organization');
    const baseInsights = [...personalInsights, ...teamInsights, ...orgInsights];

    if (!realMembers.length) return baseInsights;
    let memberIdx = 0;
    return baseInsights.map((insight) => {
      if (!insight.persons?.length) {
        return {
          ...insight,
          title: depersonalize(insight.title),
          dataSignal: depersonalize(insight.dataSignal),
          recommendation: { ...insight.recommendation, action: depersonalize(insight.recommendation.action) },
        };
      }
      const persons = insight.persons.map((_, i) => {
        const member = realMembers[(memberIdx + i) % realMembers.length];
        const nameParts = (member.name as string).trim().split(' ');
        const initials = nameParts.length >= 2
          ? `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`
          : nameParts[0].slice(0, 2);
        return {
          name: member.name as string,
          initials: initials.toUpperCase(),
          color: PERSON_COLORS[memberIdx % PERSON_COLORS.length],
          memberId: member.id as number,
          photoUrl: (member as any).photo_url ?? null,
        };
      });
      memberIdx += insight.persons.length;
      const replaceName = (s: string) => s.replace(/\b(Alex Kim|Jordan Lee|Sam Taylor)\b/g, () => persons[0]?.name ?? '');
      const title = depersonalize(replaceName(insight.title));
      const dataSignal = depersonalize(replaceName(insight.dataSignal));
      const action = depersonalize(replaceName(insight.recommendation.action));
      return { ...insight, title, dataSignal, recommendation: { ...insight.recommendation, action }, persons };
    });
  }, [realMembers, realPersonalInsights, scopeIsSelf, scopeLabel]);

  useEffect(() => {
    if (isOpen) setSessionKey((k) => k + 1);
  }, [isOpen]);

  useEffect(() => {
    if (!showSettings) return;
    const handler = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setShowSettings(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showSettings]);

  useEffect(() => {
    if (!showMore) return;
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setShowMore(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showMore]);

  const GENERATION_STEPS = [
    'Scanning calendar data…',
    'Analyzing meeting patterns…',
    'Identifying cost anomalies…',
    'Detecting collaboration trends…',
    'Evaluating focus time ratios…',
    'Cross-referencing team benchmarks…',
    'Ranking signals by impact…',
    'Composing recommendations…',
  ];

  const handleRegenerate = () => {
    setShowMore(false);
    setIsGenerating(true);
    setGeneratingStep(0);
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setGeneratingStep(step);
      if (step >= GENERATION_STEPS.length - 1) {
        clearInterval(interval);
        setTimeout(() => {
          setIsGenerating(false);
          setSessionKey((k) => k + 1);
          setReadIds(new Set());
          setIgnoredIds(new Set());
        }, 900);
      }
    }, 520);
  };

  const activeScope = isHome ? activeTab : getRouteScope(pathname);

  // All insights minus ignored (read still count)
  const totalRemaining = enrichedSampleInsights.filter(
    (i) => !ignoredIds.has(i.id),
  ).length;

  useEffect(() => {
    setCount(totalRemaining);
  }, [totalRemaining]);

  const statusOrder: Record<InsightStatus, number> = { negative: 0, attention: 1, positive: 2 };
  const scopeFiltered = enrichedSampleInsights.filter(
    (i) => (activeScope === 'all' || i.tab === activeScope) && !ignoredIds.has(i.id),
  );
  const insights = scopeFiltered
    .filter((i) => !readIds.has(i.id) && (selectedStatuses.size === 0 || selectedStatuses.has(i.status)))
    .sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);
  const readInsights = scopeFiltered.filter((i) => readIds.has(i.id));

  const handleMarkRead = (id: string) => setReadIds((prev) => new Set(prev).add(id));
  const handleMarkUnread = (id: string) => setReadIds((prev) => { const next = new Set(prev); next.delete(id); return next; });
  const handleIgnore = (id: string) => setIgnoredIds((prev) => new Set(prev).add(id));
  const handleRestoreIgnored = (id: string) => setIgnoredIds((prev) => { const next = new Set(prev); next.delete(id); return next; });

  const toggleStatus = (status: InsightStatus) => {
    setSelectedStatuses((prev) => {
      const next = new Set(prev);
      if (next.has(status)) next.delete(status);
      else next.add(status);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-4 pt-5 px-5 pb-6 flex-1 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-base font-medium text-neutral-80 tracking-[0.16px] leading-6">
          <RiLightbulbLine size={16} className="text-neutral-50 flex-shrink-0" />
          Insights
        </span>
        <div className="flex items-center gap-1">
          <div className="relative" ref={settingsRef}>
            <button
              onClick={() => setShowSettings((s) => !s)}
              className={cn(
                'flex items-center justify-center h-8 w-8 p-[6px] rounded-[6px] transition-colors',
                showSettings
                  ? 'bg-neutral-25 text-neutral-80'
                  : 'text-neutral-60 hover:bg-neutral-25 hover:text-neutral-80',
              )}
              aria-label="Filter insights"
            >
              <RiFilterLine size={16} />
            </button>
            {showSettings && (
              <SettingsDropdown
                selectedStatuses={selectedStatuses}
                onToggle={toggleStatus}
                showIgnored={showIgnored}
                onToggleIgnored={() => setShowIgnored((v) => !v)}
                hasIgnored={ignoredIds.size > 0}
              />
            )}
          </div>

          {/* More actions */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setShowMore((s) => !s)}
              className={cn(
                'flex items-center justify-center h-8 w-8 p-[6px] rounded-[6px] transition-colors',
                showMore
                  ? 'bg-neutral-25 text-neutral-80'
                  : 'text-neutral-60 hover:bg-neutral-25 hover:text-neutral-80',
              )}
              aria-label="More actions"
            >
              <RiMore2Line size={16} />
            </button>
            {showMore && (
              <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-neutral-30 rounded-xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] z-50 p-2 flex flex-col gap-0.5">
                <button
                  onClick={() => { setShowMore(false); navigate('/settings/insights'); }}
                  className="flex items-center gap-2.5 w-full px-2 py-2 rounded-lg text-sm text-neutral-70 hover:bg-neutral-15 transition-colors text-left"
                >
                  <RiSettings3Line size={15} className="text-neutral-50 flex-shrink-0" />
                  Insights settings
                </button>
                <button
                  onClick={handleRegenerate}
                  className="flex items-center gap-2.5 w-full px-2 py-2 rounded-lg text-sm text-neutral-70 hover:bg-neutral-15 transition-colors text-left"
                >
                  <RiRefreshLine size={15} className="text-neutral-50 flex-shrink-0" />
                  Re-generate insights
                </button>
              </div>
            )}
          </div>

          {showClose && (
            <button
              onClick={close}
              className="flex items-center justify-center h-8 w-8 p-[6px] rounded-[6px] text-neutral-60 hover:bg-neutral-25 hover:text-neutral-80 transition-colors"
              aria-label="Close insights"
            >
              <RiCloseLine size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Scope + filter tags */}
      {(!isHome && scopeLabel || selectedStatuses.size > 0) && (
        <div className="flex flex-wrap items-center gap-1.5 -mt-1">
          {!isHome && scopeLabel && (
            <Tooltip overlay="This filter reflects the current page scope and can't be removed">
              <span className="inline-flex items-center gap-1.5 h-7 pl-1.5 pr-3 rounded-full text-xs font-medium bg-white text-neutral-70 border border-neutral-30 cursor-default">
                <Avatar src={scopePhotoUrl} name={scopeLabel} size="small" isRounded />
                {scopeLabel}
              </span>
            </Tooltip>
          )}
          {ALL_STATUSES.filter((s) => selectedStatuses.has(s)).map((s) => {
            const { label } = STATUS_META[s];
            return (
              <span
                key={s}
                className="inline-flex items-center gap-1 h-7 pl-3 pr-1.5 rounded-full text-xs font-medium text-neutral-70 bg-white border border-neutral-30"
              >
                {label}
                <button
                  onClick={() => toggleStatus(s)}
                  className="flex items-center justify-center w-4 h-4 rounded-full hover:bg-neutral-30 transition-colors text-neutral-60 hover:text-neutral-80"
                  aria-label={`Remove ${label} filter`}
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>
      )}

      {/* Tabs (home only) */}
      {isHome && (
        <div className="flex items-center gap-1.5 flex-wrap -mt-1">
          {HOME_TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  'h-8 px-3 rounded-full text-sm font-medium leading-4 tracking-[0.119px] transition-colors whitespace-nowrap',
                  isActive
                    ? 'bg-neutral-25 text-neutral-80'
                    : 'text-neutral-70 hover:bg-neutral-20',
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Generating state */}
      {isGenerating && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 rounded-[12px] bg-neutral-15 border border-transparent p-4">
            <span className="w-4 h-4 flex-shrink-0 inline-block rounded-full border-2 border-neutral-50 border-t-transparent animate-spin" />
            <span className="text-sm text-neutral-70 font-medium transition-all duration-300">
              {GENERATION_STEPS[generatingStep]}
            </span>
          </div>
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-[12px] bg-neutral-15 border border-transparent p-4 animate-pulse">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-[8px] bg-neutral-25 flex-shrink-0" />
                <div className="flex-1 pt-1 flex flex-col gap-2">
                  <div className="h-3 bg-neutral-25 rounded w-4/5" />
                  <div className="h-3 bg-neutral-20 rounded w-3/5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Active + read + ignored cards */}
      {!isGenerating && (
        <>
          <div className="flex flex-col gap-3">
            {insights.length > 0 ? (
              insights.map((insight) => (
                <InsightCard
                  key={`${sessionKey}-${insight.id}`}
                  insight={insight}
                  onMarkRead={handleMarkRead}
                  onIgnore={handleIgnore}
                />
              ))
            ) : (
              <div className="flex flex-col items-center gap-3 py-8">
                {readInsights.length > 0 ? (
                  <p className="text-sm text-neutral-50 leading-5">No unread insights</p>
                ) : (
                  <>
                    <p className="text-sm text-neutral-50 leading-5">No insights for this category</p>
                    <button
                      onClick={handleRegenerate}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[6px] text-sm text-neutral-60 border border-neutral-30 hover:bg-neutral-15 hover:text-neutral-80 transition-colors"
                    >
                      <RiRefreshLine size={14} />
                      Regenerate insights
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Read insights section */}
          {readInsights.length > 0 && (
            <>
              <div className="border-t border-neutral-25 -mx-5 my-1" />
              <div className="flex flex-col gap-3">
                <p className="text-xs font-medium text-neutral-50 tracking-[0.09px]">Read insights</p>
                {readInsights.map((insight) => (
                  <InsightCard
                    key={`read-${insight.id}`}
                    insight={insight}
                    isRead
                    onMarkRead={handleMarkRead}
                    onMarkUnread={handleMarkUnread}
                    onIgnore={handleIgnore}
                  />
                ))}
              </div>
            </>
          )}

          {/* Ignored insights section */}
          {showIgnored && ignoredIds.size > 0 && (() => {
            const ignored = enrichedSampleInsights.filter(
              (i) => ignoredIds.has(i.id) && (activeScope === 'all' || i.tab === activeScope),
            );
            if (!ignored.length) return null;
            return (
              <>
                <div className="border-t border-neutral-25 -mx-5 my-1" />
                <div className="flex flex-col gap-3">
                  <p className="text-xs font-medium text-neutral-50 tracking-[0.09px]">Ignored insights</p>
                  {ignored.map((insight) => (
                    <InsightCard
                      key={`ignored-${insight.id}`}
                      insight={insight}
                      isRead
                      onMarkRead={handleMarkRead}
                      onMarkUnread={handleRestoreIgnored}
                      onIgnore={handleIgnore}
                    />
                  ))}
                </div>
              </>
            );
          })()}
        </>
      )}
    </div>
  );
};

// ── Settings dropdown ─────────────────────────────────────────────────────────
const SettingsDropdown = ({
  selectedStatuses,
  onToggle,
  showIgnored,
  onToggleIgnored,
  hasIgnored,
}: {
  selectedStatuses: Set<InsightStatus>;
  onToggle: (s: InsightStatus) => void;
  showIgnored: boolean;
  onToggleIgnored: () => void;
  hasIgnored: boolean;
}) => (
  <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-neutral-30 rounded-xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] z-50 p-2 flex flex-col gap-0.5">
    {ALL_STATUSES.map((value) => {
      const { label } = STATUS_META[value];
      const checked = selectedStatuses.has(value);
      return (
        <div
          key={value}
          onClick={() => onToggle(value)}
          className="flex items-center px-2 py-1.5 rounded-lg hover:bg-neutral-15 transition-colors cursor-pointer"
        >
          <Checkbox
            value={checked}
            onChange={() => onToggle(value)}
            label={label}
          />
        </div>
      );
    })}
    {hasIgnored && (
      <>
        <div className="my-1 border-t border-neutral-20" />
        <div
          onClick={onToggleIgnored}
          className="flex items-center px-2 py-1.5 rounded-lg hover:bg-neutral-15 transition-colors cursor-pointer"
        >
          <Checkbox
            value={showIgnored}
            onChange={onToggleIgnored}
            label="Show ignored"
          />
        </div>
      </>
    )}
  </div>
);

// ── Main export ───────────────────────────────────────────────────────────────
const InsightsPanel = ({ forHome = false }: { forHome?: boolean }): JSX.Element | null => {
  const { isOpen, close, count, scopeLabel } = useInsights();
  const { pathname } = useLocation();
  const isHome = forHome || pathname === '/home' || pathname === '/';
  const isWide = useIsWide(1350);

  if (isHome) {
    // Wide desktop: always-visible inline widget, no close button
    if (isWide) {
      return (
        <div className="w-[432px] flex-shrink-0 flex flex-col border border-neutral-25 rounded-xl overflow-hidden bg-white self-start">
          <PanelContent
            isHome
            showClose={false}
            isOpen={isOpen}
            close={close}
            count={count}
            scopeLabel={scopeLabel}
            pathname={pathname}
          />
        </div>
      );
    }

    // Narrow (tablet): overlay drawer — show close button
    if (!isOpen) return null;
    return (
      <>
        <div className="fixed inset-0 bg-black/25 z-40" onClick={close} aria-hidden />
        <div className="fixed right-0 top-0 bottom-0 z-50 w-[432px] bg-white shadow-2xl flex flex-col overflow-hidden">
          <PanelContent
            isHome
            showClose
            isOpen={isOpen}
            close={close}
            count={count}
            scopeLabel={scopeLabel}
            pathname={pathname}
          />
        </div>
      </>
    );
  }

  if (!isOpen) return null;

  return (
    <div className="w-[440px] flex-shrink-0 border-l border-neutral-30 bg-white flex flex-col overflow-hidden">
      <PanelContent
        isHome={false}
        showClose
        isOpen={isOpen}
        close={close}
        count={count}
        scopeLabel={scopeLabel}
        pathname={pathname}
      />
    </div>
  );
};

export default InsightsPanel;
