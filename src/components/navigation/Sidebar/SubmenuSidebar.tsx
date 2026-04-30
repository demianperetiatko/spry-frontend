import React, { Fragment } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { Button } from 'components/forms';
import SidebarItem from './SidebarItem/SidebarItem';
import CheckAccess from 'components/features/CheckAccess';
import OrganizationSelect from './OrganizationSelect/OrganizationSelect';

import styles from './Sidebar.module.scss';

import { SideBarMenuItem } from './types';

type SubmenuSidebarProps = {
  selectedItem: SideBarMenuItem;
};

const SubmenuSidebar = ({ selectedItem }: SubmenuSidebarProps): JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={classNames(styles.header, styles.submenuHeader)}>
        <Button
          variant="tertiary"
          icon="RiArrowLeftSLine"
          onClick={() => navigate('/')}
          className={styles.backButton}
        />
        <h4>{selectedItem.label}</h4>
      </div>
      <OrganizationSelect isExpanded={true} />
      <div className={classNames(styles.menu, styles.expanded)}>
        {selectedItem.subMenu?.map((item) => (
          <Fragment key={item.path}>
            {item.separate && (
              <div
                className={classNames(styles.separator, {
                  [styles.withLabel]: item.separatorLabel,
                })}
              >
                {item.separatorLabel && (
                  <span className={styles.separatorLabel}>
                    {item.separatorLabel}
                  </span>
                )}
              </div>
            )}
            <CheckAccess allowedProfileTypes={item.allowedProfileTypes}>
              <SidebarItem
                icon={item.icon}
                linkTo={`/${selectedItem.path}/${item.path}`}
                label={item.label}
                expanded={true}
                amplitudeEvent={item?.amplitudeEvent}
              />
            </CheckAccess>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default SubmenuSidebar;
