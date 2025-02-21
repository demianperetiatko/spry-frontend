import React, { useEffect, useState } from 'react';
import { Select } from 'components/forms';
import { formatDate } from 'globals/utils/date';
import InfosContainer from './InfosContainer/InfosContainer';
import PlotsContainer from './PlotsContainer/PlotsContainer';
import styles from './OverviewPage.module.scss';
import { useMembers } from 'globals/hooks/useMembers';
import {
  viewOptions,
  periodOptions,
  memberOptionsBase,
  PeriodOptionType,
} from './OverviewOptions';

export type SelectOption = {
  value: string | number;
  label: string;
  icon?: string;
};

export type OptionGroup = {
  label: string;
  options: SelectOption[];
};

const OverviewPage = (): JSX.Element => {
  const [selMember, setSelMember] = useState<string>('all');
  const [periodValue, setPeriodValue] = useState<SelectOption>(
    periodOptions[0].options[2],
  );
  const [typeView, setTypeView] = useState<SelectOption>(viewOptions[0]);
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [memberOptions, setMemberOptions] = useState<OptionGroup[]>([
    memberOptionsBase[0],
  ]);

  const handleChange = (value: string): void => {
    setSelMember(value);
  };

  const handleTeamChange = (value: SelectOption): void => {
    setTypeView(value);
  };

  const handleChangeSelectPeriod = (value: SelectOption): void => {
    setPeriodValue(value);
  };

  useEffect(() => {
    let start: Date, end: Date;
    switch (periodValue.value) {
      case PeriodOptionType.CURRENT_MONTH:
        start = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
        end = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);
        break;
      case PeriodOptionType.NEXT_30_DAYS:
        start = new Date();
        end = new Date();
        end.setDate(start.getDate() + 30);
        break;
      case PeriodOptionType.LAST_30_DAYS:
        end = new Date();
        start = new Date();
        start.setDate(end.getDate() - 30);
        break;
      default:
        return;
    }
    setStartDate(formatDate(start));
    setEndDate(formatDate(end));
  }, [periodValue.value]);

  const { membersList } = useMembers();
  const { data: members } = membersList;

  useEffect(() => {
    if (members) {
      setMemberOptions([
        ...memberOptionsBase,
        {
          label: '',
          options: members.map((item) => ({
            value: item.id,
            label: item.email,
          })),
        },
      ]);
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
        typeView={typeView.value.toString()}
      />
      <PlotsContainer
        selMember={selMember}
        startDate={startDate}
        endDate={endDate}
        typeView={typeView.value.toString()}
      />
    </div>
  );
};

export default OverviewPage;
