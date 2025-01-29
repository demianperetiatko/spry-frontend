import React from 'react';
import { FieldWrapper, Input } from 'components/forms';

const PersonalView = () => {
  return (
    <>
      <p>Personal view</p>
      <div
        style={{
          display: 'flex',
          flexFlow: 'row wrap',
          marginLeft: '20px',
          maxWidth: '600px',
        }}
      >
        <FieldWrapper label="Medium">
          <Input
            size="medium"
            id="test"
            placeholder="Type here"
            icon="RiSearchLine"
            description="Description"
          />
        </FieldWrapper>
        <FieldWrapper label="Large right icon">
          <Input
            size="large"
            placeholder="Type here"
            icon="RiArrowDownSLine"
            iconPosition="right"
          />
        </FieldWrapper>
        <FieldWrapper
          label="Disabled with helper"
          helperText="Editing is not allowed"
        >
          <Input disabled />
        </FieldWrapper>
        <FieldWrapper errorMessage="Error text" label="With error">
          <Input size="large" placeholder="Type here" />
        </FieldWrapper>
      </div>
    </>
  );
};

export default PersonalView;
