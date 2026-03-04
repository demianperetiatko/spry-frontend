import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import { FieldWrapper, Textarea } from 'components/forms';
import styles from './FeedBackDialog.module.scss';
import { useProfile } from '../../../globals/hooks';

export type FeedbackDialogFormValues = {
  feedback: string;
};

type FeedbackDialogFormProps = {
  formData: UseFormReturn<FeedbackDialogFormValues>;
  subtitle?: string;
};

export function FeedbackDialogForm({
  formData,
  subtitle,
}: FeedbackDialogFormProps) {
  const { control } = formData;
  const { profile } = useProfile();

  return (
    <form>
      {subtitle && (
        <p className={styles.feedbackDialogSubTitle}>
          {subtitle} <span>{profile?.email || ''}</span>
        </p>
      )}
      <Controller
        control={control}
        name="feedback"
        rules={{
          required: { message: 'Text field can’t be empty', value: true },
          minLength: { message: 'Please provide more details', value: 10 },
        }}
        render={({
          field: { onChange, value, ref },
          fieldState: { error },
        }) => (
          <FieldWrapper
            errorMessage={error?.message}
            errorClassName={styles.feedbackDialogFormInputError}
          >
            <Textarea
              ref={ref}
              value={value}
              onChange={onChange}
              placeholder="Share your thoughts, complaints, ideas... "
              isError={!!error}
            />
          </FieldWrapper>
        )}
      />
    </form>
  );
}
