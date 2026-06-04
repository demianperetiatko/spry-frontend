import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import { FieldWrapper, Textarea } from 'components/forms';
import { useProfile } from 'globals/hooks';
import { useContent } from 'globals/hooks/useContent';

export type FeedbackDialogFormValues = {
  message: string;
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
  const { getContent } = useContent();

  return (
    <form>
      {subtitle && (
        <p className="text-left mt-0 mb-4 text-neutral-60 [&>span]:font-medium [&>span]:text-neutral-80">
          {subtitle} <span>{profile?.email || ''}</span>
        </p>
      )}
      <Controller
        control={control}
        name="message"
        rules={{
          required: {
            message: getContent('common.form.validation.feedback.required'),
            value: true,
          },
          minLength: {
            message: getContent('common.form.validation.feedback.min_length'),
            value: 10,
          },
        }}
        render={({
          field: { onChange, value, ref },
          fieldState: { error },
        }) => (
          <FieldWrapper
            errorMessage={error?.message}
            className="mb-0"
            errorClassName="text-left"
          >
            <Textarea
              name="message"
              ref={ref}
              value={value}
              onChange={onChange}
              placeholder={getContent('common.form.placeholders.feedback')}
              isError={!!error}
            />
          </FieldWrapper>
        )}
      />
    </form>
  );
}
