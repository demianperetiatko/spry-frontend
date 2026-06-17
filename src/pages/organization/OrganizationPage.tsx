import React from 'react';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import InsightsButton from 'components/features/InsightsButton/InsightsButton';

const OrganizationPage = (): JSX.Element => {
  return (
    <>
      <PageHeader title="Organization" actions={<InsightsButton />} />
      <PageContainer>{null}</PageContainer>
    </>
  );
};

export default OrganizationPage;
