import React, { Fragment, useState } from 'react';
import classNames from 'classnames';
import SidebarItem from './SidebarItem/SidebarItem';
import { Icon, Button } from 'components/forms';
import sidebarMenuConfig from 'globals/configs/sidebarMenuConfig';
import useSettings from 'globals/hooks/useSettings';
import ProfileItem from './ProfileItem/ProfileItem';
import OrganizationSelect from './OrganizationSelect/OrganizationSelect';

const DefaultSidebar = (): JSX.Element => {
  const [isExpanded, setIsExpanded] = useSettings('SIDEBAR_EXPANDED', true);
  const [isHoveredSideBar, setIsHoveredSideBar] = useState(false);

  const toggleSideBar = () => {
    setIsExpanded(!isExpanded);
    setIsHoveredSideBar(false);
  };

  // all except the last item
  const mainMenu = sidebarMenuConfig.slice(0, -1);
  // last item
  const settingsItem = sidebarMenuConfig.at(-1);

  return (
    <div
      className="h-full relative"
      onMouseEnter={() => setIsHoveredSideBar(true)}
      onMouseLeave={() => setIsHoveredSideBar(false)}
    >
      <div className="flex items-center justify-between ml-5 mr-4 mt-4 pb-2.5">
        {(isExpanded || !isHoveredSideBar) && <Icon size={32} name="logo" />}
        {isHoveredSideBar && (
          <Button
            icon={isExpanded ? 'RiExpandLeftLine' : 'RiExpandRightLine'}
            onClick={toggleSideBar}
            variant="tertiary"
          />
        )}
      </div>
      <OrganizationSelect isExpanded={isExpanded} />
      <div
        className={classNames(
          'flex-1 mx-4 transition-[min-width] duration-200 ease-[ease] min-w-9.5',
          { 'min-w-48': isExpanded },
        )}
      >
        {mainMenu.map((item) => (
          <Fragment key={item.path}>
            {item.separate && (
              <div
                className={classNames(
                  'border-b border-neutral-30 flex items-center w-full mb-4.75 mt-1.75 relative',
                  {
                    'my-1.75 mx-2.5 w-[calc(100%-20px)] not-first:pt-4':
                      item.separatorLabel,
                  },
                )}
              >
                {item.separatorLabel && isExpanded && (
                  <span className="absolute pr-2.5 bg-neutral-10 text-neutral-50 t-helper leading-3.75">
                    {item.separatorLabel}
                  </span>
                )}
              </div>
            )}
            <SidebarItem
              icon={item.icon}
              linkTo={item.path}
              label={item.label}
              expanded={isExpanded}
              amplitudeEvent={item?.amplitudeEvent}
            />
          </Fragment>
        ))}
      </div>
      <div
        className={classNames('mx-4 mb-4 absolute bottom-0 w-9.5', {
          'w-48': isExpanded,
        })}
      >
        <SidebarItem
          icon={settingsItem?.icon}
          label={settingsItem?.label}
          linkTo={settingsItem?.path}
          expanded={isExpanded}
        />
        <ProfileItem />
      </div>
    </div>
  );
};

export default DefaultSidebar;
