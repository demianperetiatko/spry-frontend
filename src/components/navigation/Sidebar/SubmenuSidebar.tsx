import React, { Fragment } from 'react';
import classNames from 'classnames';
import { useNavigate } from 'react-router-dom';
import { Button } from 'components/forms';
import SidebarItem from './SidebarItem/SidebarItem';
import CheckAccess from 'components/features/CheckAccess';
import OrganizationSelect from './OrganizationSelect/OrganizationSelect';

import { SideBarMenuItem } from './types';

type SubmenuSidebarProps = {
  selectedItem: SideBarMenuItem;
};

const SubmenuSidebar = ({ selectedItem }: SubmenuSidebarProps): JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className="h-full relative">
      <div className="flex items-center justify-start mx-4 mt-4 pb-2.5">
        <Button
          variant="tertiary"
          icon="RiArrowLeftSLine"
          onClick={() => navigate('/')}
          className="mr-1.5"
        />
        <h4>{selectedItem.label}</h4>
      </div>
      <OrganizationSelect isExpanded={true} />
      <div className="flex-1 mx-4 min-w-48">
        {selectedItem.subMenu?.map((item) => (
          <Fragment key={item.path}>
            {item.separate && (
              <div
                className={classNames(
                  'border-b border-neutral-30 flex items-center w-full my-4 relative',
                  {
                    'my-1.75 mx-2.5 w-[calc(100%-20px)] not-first:pt-4':
                      item.separatorLabel,
                  },
                )}
              >
                {item.separatorLabel && (
                  <span className="absolute pr-2.5 bg-neutral-10 text-neutral-50 t-helper leading-3.75">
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
