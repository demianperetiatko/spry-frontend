import React, { useEffect, useState } from 'react';
import { Select } from 'components/forms';
import { formatDate } from 'globals/utils/date';
import InfosContainer from './InfosContainer';
import PlotsContainer from './PlotsContainer';
import styles from './OverviewPage.module.scss';
import { useMembers } from 'globals/hooks/useMembers';

type Member = {
  id: number;
  email: string;
};

type SelectOption = {
  value: string | number;
  label: string;
  icon?: string;
};

type OptionGroup = {
  label: string;
  options: SelectOption[];
};

function transformData(inputArray: Member[]): SelectOption[] {
  return inputArray.map((item) => ({
    value: item.id,
    label: item.email,
  }));
}

const OverviewPage = (): JSX.Element => {
  const [selMember, setSelMember] = useState<string>('all');
  const [periodValue, setPeriodValue] = useState<string>('current_month');
  const [typeView, setTypeView] = useState<string>('week');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [member, setMember] = useState<SelectOption[]>([]);

  const getCurrentMonthAbbreviation = (): string => {
    const now = new Date();
    return formatDate(now, 'MMM');
  };

  const periodOptions: OptionGroup[] = [
    {
      label: '',
      options: [
        { value: 'next_30_days', label: 'Next 30 days' },
        { value: 'last_30_days', label: 'Last 30 days' },
        {
          value: 'current_month',
          label: `Current month (${getCurrentMonthAbbreviation()})`,
        },
      ],
    },
    {
      label: '',
      options: [
        { value: 'custom', label: 'Custom', icon: 'RiCalendarEventLine' },
      ],
    },
  ];

  const viewOptions: SelectOption[] = [
    { value: 'week', label: 'Weekly view' },
    { value: 'day', label: 'Daily view' },
  ];

  const memberOptions: OptionGroup[] = [
    {
      label: '',
      options: [{ value: 'all', label: 'Whole team' }],
    },
    {
      label: '',
      options: member,
    },
  ];

  const handleChange = (value: string): void => {
    setSelMember(value);
  };

  const handleTeamChange = (value: string): void => {
    setTypeView(value);
  };

  const handleChangeSelectPeriod = (value: string): void => {
    setPeriodValue(value);
  };

  useEffect(() => {
    let start: Date, end: Date;
    switch (periodValue) {
      case 'current_month':
        start = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
        end = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);
        break;
      case 'next_30_days':
        start = new Date();
        end = new Date();
        end.setDate(start.getDate() + 30);
        break;
      case 'last_30_days':
        end = new Date();
        start = new Date();
        start.setDate(end.getDate() - 30);
        break;
      default:
        return;
    }
    setStartDate(formatDate(start));
    setEndDate(formatDate(end));
  }, [periodValue]);

  const { membersList } = useMembers();
  const { data: members } = membersList;

  useEffect(() => {
    if (members) {
      setMember(transformData(members));
    }
  }, [members]);

  return (
    <div className={styles.mainContainer}>
      <div className={styles.menuContainer}>
        <Select
          options={memberOptions}
          placeholder="Search by name or email"
          defaultValue={memberOptions[0].options[0]}
          onChange={handleChange}
        />
        <div></div>
        <Select
          defaultValue={periodOptions[0].options[2]}
          onChange={handleChangeSelectPeriod}
          isSearchable={false}
          options={periodOptions}
        />
        <Select
          value={typeView}
          defaultValue={viewOptions[0]}
          isSearchable={false}
          onChange={handleTeamChange}
          options={viewOptions}
        />
      </div>
      <InfosContainer
        selMember={selMember}
        startDate={startDate}
        endDate={endDate}
        typeView={typeView}
      />
      <PlotsContainer
        selMember={selMember}
        startDate={startDate}
        endDate={endDate}
        typeView={typeView}
      />
    </div>
  );
};

export default OverviewPage;
