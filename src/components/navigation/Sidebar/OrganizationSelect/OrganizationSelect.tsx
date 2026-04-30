import { useUser } from 'globals/hooks/useUser';
import { Organization } from 'globals/types/Organization';
import { useSelectedOrganizationId } from 'globals/hooks/useSelectedOrganizationId';
import Select from 'components/forms/Select/Select';
import styles from './OrganizationSelect.module.scss';

const OrganizationSelect = ({ isExpanded }: { isExpanded: boolean }) => {
  const { data: userResponse, isLoading } = useUser();

  const { selectedOrgId, setSelectedOrgId } = useSelectedOrganizationId();

  if (isLoading || !isExpanded) return null;

  const userData = (userResponse as any)?.data || userResponse;
  const rawOrganizations = (userData as any)?.organizations || [];

  // Normalize organizations for the select options
  const organizations: Organization[] = rawOrganizations.map((org: any) => ({
    ...org,
    organization_id: org.organization_id || org.id,
    organization_name: org.organization_name || org.name,
  }));

  if (organizations.length <= 1) return null;

  const options = organizations.map((org) => ({
    label: org.organization_name,
    value: org.organization_id,
  }));

  const selectedOption = options.find((opt) => opt.value === selectedOrgId);

  return (
    <div className={styles.container}>
      <Select
        options={options}
        value={selectedOption}
        onChange={(opt) => opt && setSelectedOrgId(String(opt.value))}
        isSearchable={false}
      />
    </div>
  );
};

export default OrganizationSelect;
