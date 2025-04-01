import React from 'react';
import Tab from './Tab';

import styles from './Tabs.module.scss';

import { TabProps } from './Tab';
import classNames from 'classnames';

type TabsProps = {
  tabs: TabProps[];
  className?: string;
};

const Tabs = ({ tabs, className }: TabsProps): JSX.Element => {
  return (
    <div className={classNames(styles.tabsContainer, className)}>
      {tabs.map((tab, index) => (
        <React.Fragment key={index}>
          <Tab
            label={tab.label}
            linkTo={tab.linkTo}
            onClick={tab.onClick}
            isActive={tab.isActive}
          />
        </React.Fragment>
      ))}
    </div>
  );
};

export default Tabs;
