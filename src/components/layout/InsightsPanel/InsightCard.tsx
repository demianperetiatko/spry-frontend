import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from 'components';
import Avatar from 'components/Avatar/Avatar';
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiArrowUpLine,
  RiArrowDownLine,
  RiMoneyDollarCircleLine,
  RiFocusLine,
  RiCalendarLine,
  RiGroupLine,
  RiScalesLine,
  RiLinksLine,
  RiUserLine,
  RiCheckLine,
  RiEyeLine,
  RiEyeOffLine,
  RiArrowGoBackLine,
} from '@remixicon/react';
import { cn } from 'globals/utils/cn';
import { Insight, InsightStatus, InsightIconType } from './insightsData';

// ── Status colors (bg, icon color) ────────────────────────────────────────────
const statusStyle: Record<InsightStatus, { bg: string; color: string }> = {
  negative: { bg: '#FFEAEA', color: '#D94444' },
  attention: { bg: '#FFF3DC', color: '#C48A1A' },
  positive: { bg: '#E3F6EC', color: '#28A861' },
};

// ── Icon per type ───────────────────────────────────────────────────────────
function insightIcon(iconType: InsightIconType, status: InsightStatus, isRead: boolean): React.ReactNode {
  const { bg, color } = statusStyle[status];

  const iconMap: Record<InsightIconType, React.ReactNode> = {
    'trending-up':   <RiArrowUpLine size={14} />,
    'trending-down': <RiArrowDownLine size={14} />,
    'cost':          <RiMoneyDollarCircleLine size={14} />,
    'focus':         <RiFocusLine size={14} />,
    'calendar':      <RiCalendarLine size={14} />,
    'meeting-size':  <RiGroupLine size={14} />,
    'balance':       <RiScalesLine size={14} />,
    'collab':        <RiLinksLine size={14} />,
    'person':        <RiUserLine size={14} />,
    'check':         <RiCheckLine size={14} />,
  };

  return (
    <span
      className="flex items-center justify-center w-7 h-7 rounded-[8px] flex-shrink-0"
      style={
        isRead
          ? { backgroundColor: '#F5F5F5', color: '#AEAEAE', border: '1px solid #E0E0E0' }
          : { backgroundColor: bg, color, border: `1px solid ${color}33` }
      }
    >
      {iconMap[iconType]}
    </span>
  );
}


interface InsightCardProps {
  insight: Insight;
  isRead?: boolean;
  onMarkRead: (id: string) => void;
  onMarkUnread?: (id: string) => void;
  onIgnore: (id: string) => void;
}

const InsightCard = ({ insight, isRead = false, onMarkRead, onMarkUnread, onIgnore }: InsightCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      onClick={() => setIsExpanded((v) => !v)}
      onMouseDown={(e) => e.preventDefault()}
      className={cn(
        'relative rounded-[12px] transition-colors select-none p-4 cursor-pointer',
        isExpanded
          ? 'bg-white border border-neutral-30 shadow-[0px_3px_10px_0px_rgba(0,0,0,0.07)] hover:border-neutral-40 hover:shadow-[0px_4px_14px_0px_rgba(0,0,0,0.10)]'
          : 'bg-neutral-15 border border-transparent hover:border-neutral-30',
      )}
    >
      {/* Title row */}
      <div className="flex items-start gap-2.5 pr-6">
        {insightIcon(insight.iconType, insight.status, isRead)}
        <p className="text-sm font-normal leading-5 tracking-[0.119px] pt-[5px] text-black">
          {insight.title}
        </p>
      </div>

      {/* Person tags */}
      {insight.persons && insight.persons.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3 ml-9" onClick={(e) => e.stopPropagation()}>
          {insight.persons.map((person) => (
            <Tooltip key={person.name} overlay={`See details for ${person.name}`}>
              <button
                onClick={() =>
                navigate(
                  person.memberId
                    ? `/personal-analytics?memberId=${person.memberId}`
                    : `/personal-analytics?member=${encodeURIComponent(person.name)}`,
                )
              }
                className="inline-flex items-center gap-1.5 h-6 pl-1 pr-2.5 rounded-full bg-neutral-20 text-neutral-80 hover:bg-neutral-30 transition-colors cursor-pointer"
              >
                <Avatar
                  src={person.photoUrl}
                  name={person.name}
                  size="small"
                  isRounded
                  className={!person.photoUrl ? 'text-[9px]' : ''}
                  style={!person.photoUrl ? { backgroundColor: person.color } as React.CSSProperties : undefined}
                  customContent={!person.photoUrl
                    ? <span className="text-white text-[9px] font-semibold">{person.name.charAt(0).toUpperCase()}</span>
                    : undefined
                  }
                />
                <span className="text-xs leading-4 tracking-[0.09px]">{person.name}</span>
              </button>
            </Tooltip>
          ))}
        </div>
      )}

      {/* Expanded content */}
      {isExpanded && (
        <div className="flex flex-col gap-4 mt-4">
          {/* Data signal */}
          <div className="flex flex-col gap-1.5">
            <p className="text-xs text-neutral-60 leading-[18px] tracking-[0.09px]">Data signal:</p>
            <p className="text-sm text-black leading-5 tracking-[0.119px]">{insight.dataSignal}</p>
          </div>

          {/* Recommendation */}
          <div className="flex flex-col gap-1.5">
            <p className="text-xs text-neutral-60 leading-[18px] tracking-[0.09px]">Recommendation:</p>
            <p className="text-sm leading-5 tracking-[0.119px]">
              <span className="text-black">{insight.recommendation.action} </span>
              <span className="text-[#747474]">to achieve </span>
              <span className="text-black">{insight.recommendation.outcome}</span>
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {isRead ? (
              <button
                onClick={() => onMarkUnread?.(insight.id)}
                className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[6px] text-xs text-neutral-60 hover:bg-neutral-25 hover:text-neutral-80 transition-colors"
              >
                <RiArrowGoBackLine size={14} />
                Mark as unread
              </button>
            ) : (
              <>
                <button
                  onClick={() => onMarkRead(insight.id)}
                  className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[6px] text-xs text-neutral-60 hover:bg-neutral-25 hover:text-neutral-80 transition-colors"
                >
                  <RiCheckLine size={14} />
                  Mark as read
                </button>
                <button
                  onClick={() => onIgnore(insight.id)}
                  className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[6px] text-xs text-neutral-60 hover:bg-neutral-25 hover:text-neutral-80 transition-colors"
                >
                  <RiEyeOffLine size={14} />
                  Ignore
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Expand / collapse indicator */}
      <span className="absolute top-3 right-3 flex items-center justify-center h-6 w-6 p-[3px] text-neutral-50 pointer-events-none">
        {isExpanded ? <RiArrowUpSLine size={16} /> : <RiArrowDownSLine size={16} />}
      </span>
    </div>
  );
};

export default InsightCard;
