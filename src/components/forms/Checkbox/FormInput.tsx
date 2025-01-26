import React from 'react';
import {
  FieldValues,
  useController,
  UseControllerProps,
} from 'react-hook-form';

type ControlledInputProps<T extends FieldValues> = UseControllerProps<T> & {
  children: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const FormInput = <T extends FieldValues>({
  name,
  control,
  defaultValue,
  rules,
  shouldUnregister,
  children,
  onChange,
  ...rest
}: ControlledInputProps<T>) => {
  const { field } = useController({
    name,
    control,
    defaultValue,
    rules,
    shouldUnregister,
  });

  return React.cloneElement(children as React.ReactElement, {
    ...field,
    ...rest,
    onChange: onChange ?? field.onChange,
  });
};

export default FormInput;
