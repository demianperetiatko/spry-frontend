import React, { useCallback, useEffect, useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import Toggle from '../../components/forms/Toggle/Toggle';
import FormInput from '../../components/forms/Checkbox/FormInput';
import RadioButtonGroup from '../../components/forms/RadioButtonGroup/RadioButtonGroup';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import styles from './MeetingCostsPage.module.scss';
import Select from 'components/forms/Select/Select';
import Input from 'components/forms/Input/Input';
import Button from 'components/forms/Button/Button/Button';
import { Link } from 'react-router-dom';
import useNavigationPrompt from 'globals/hooks/useNavigationPrompt';
import { useConfirmDialog } from 'components/Dialog/ConfirmDialog';
import { CostSettings } from 'globals/services/profileService';
import { useProfile } from 'globals/hooks';
import { toast } from 'react-toastify';
import { RiInformationLine } from '@remixicon/react';
import Tooltip from 'components/Tooltip/Tooltip';

const defaultValues = {
  cost_is_active: false,
  currency: 'USD',
  cost_period: 'hour',
  cost_type: 'per_member',
  average_cost: 0,
  cost_visibility: 'owner',
};

const MeetingCostsPage = () => {
  const {
    handleSubmit,
    formState: { isDirty, errors },
    control,
    watch,
    reset,
    setValue,
  } = useForm<CostSettings>({ defaultValues });

  const { costSettings, updateCostSettings } = useProfile();
  const [initialValues, setInitialValues] = useState<CostSettings | null>(null);

  useEffect(() => {
    const normalizedValues = {
      cost_is_active:
        costSettings?.data.cost_is_active ?? defaultValues.cost_is_active,
      currency: costSettings?.data.currency ?? defaultValues.currency,
      cost_period: costSettings?.data.cost_period ?? defaultValues.cost_period,
      cost_type: costSettings?.data.cost_type ?? defaultValues.cost_type,
      average_cost:
        costSettings?.data.average_cost ?? defaultValues.average_cost,
      cost_visibility:
        costSettings?.data.cost_visibility ?? defaultValues.cost_visibility,
    };
    setInitialValues(normalizedValues);
    reset(normalizedValues);
  }, [costSettings, reset]);

  const currencyOptions = [
    { label: 'US Dollar', value: 'USD', sign: '$' },
    { label: 'Euro', value: 'EUR', sign: '€' },
  ];

  const periodOptions = [
    { label: 'Year', value: 'year' },
    { label: 'Month', value: 'month' },
    { label: 'Hour', value: 'hour' },
  ];

  const costTypeOptions = [
    {
      value: 'per_member',
      children: (
        <div className={styles.costType}>
          <div className={styles.costTypeTitle}>Cost per member</div>
          <div className={styles.costTypeDescription}>
            You can set the unique cost for each member. Go to{' '}
            <Link to="/settings/members" className={styles.costTypeLink}>
              Members
            </Link>{' '}
            to set up the costs.
          </div>
        </div>
      ),
    },
    {
      value: 'average',
      children: (
        <div className={styles.costType}>
          <div className={styles.costTypeTitle}>
            Average cost for all members
          </div>
          <div className={styles.costTypeDescription}>
            The average cost will be applied for all members.
          </div>
        </div>
      ),
    },
  ];

  const visibilityOptions = [
    { label: 'Space owner (You)', value: 'owner' },
    { label: 'Team managers', value: 'owner_manager' },
    { label: 'All members', value: 'all' },
  ];

  const costType = watch('cost_type');
  const isActive = watch('cost_is_active');
  const currency = watch('currency');

  const onSubmit: SubmitHandler<CostSettings> = useCallback(
    async (data) => {
      try {
        await updateCostSettings(data);
        toast.success('Meetings costs updated');
      } catch (error) {
        toast.error('Failed to save meeting costs');
      }
    },
    [updateCostSettings],
  );

  const { modal: confirmNavigateDialog, invoke: confirmNavigation } =
    useConfirmDialog({
      title: 'Save changes?',
      content:
        'Please note that some members already have costs specified. Updating the Meetings cost settings may affect the existing configuration. Do you want to save changes?',
      confirmText: 'Save',
      cancelText: 'Discard changes',
    });

  const handleCancel = useCallback(() => {
    if (initialValues) {
      reset(initialValues);
    }
  }, [initialValues, reset]);

  const handleNavigationConfirm = useCallback(() => {
    handleSubmit(onSubmit)();
  }, [handleSubmit, onSubmit]);

  useNavigationPrompt({
    shouldBlock: isDirty,
    confirmNavigation,
    onConfirm: handleNavigationConfirm,
    onDismiss: handleCancel,
  });

  const { modal: confirmDeactivateDialog, invoke: confirmDeactivate } =
    useConfirmDialog({
      title: 'Deactivate Meeting Costs?',
      content:
        'Are you sure that you want to deactivate this feature? Cost-related analytics will not be visible.',
      confirmText: 'Deactivate',
      cancelText: 'Cancel',
    });

  const handleCostIsActiveChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.checked;

      if (!newValue) {
        const confirmed = await confirmDeactivate();
        if (!confirmed) {
          return;
        } else {
          try {
            await updateCostSettings({ cost_is_active: newValue });
            toast.success('Meetings costs deactivated');
          } catch (error) {
            toast.error('Failed to save meeting costs');
          }
        }
      }

      setValue('cost_is_active', newValue, { shouldDirty: true });
    },
    [confirmDeactivate, setValue, updateCostSettings],
  );

  const getCurrencySign = (currency: string | undefined) => {
    return currencyOptions.find((option) => option.value === currency)?.sign;
  };

  return (
    <>
      <PageHeader title="Meeting Costs" />
      <PageContainer>
        <div className={styles.text}>
          <p>
            [Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            eni...]
          </p>
        </div>
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FormInput
              name="cost_is_active"
              control={control}
              onChange={handleCostIsActiveChange}
            >
              <Toggle
                label="Enable meeting costs"
                className={styles.enableMeetingCosts}
                direction="left"
              />
            </FormInput>

            {isActive && (
              <>
                <div className={styles.formRowNarrow}>
                  <FormInput name="currency" control={control}>
                    <Select options={currencyOptions} label="Currency" />
                  </FormInput>
                </div>

                <div className={styles.formRowNarrow}>
                  <FormInput name="cost_period" control={control}>
                    <Select options={periodOptions} label="Cost period" />
                  </FormInput>
                </div>

                <div className={styles.formRow}>
                  <FormInput name="cost_type" control={control}>
                    <RadioButtonGroup
                      options={costTypeOptions}
                      className={styles.costTypeRadioButton}
                    />
                  </FormInput>
                </div>

                {costType === 'average' && (
                  <div className={styles.averageCost}>
                    <FormInput
                      name="average_cost"
                      control={control}
                      shouldUnregister
                      valueAsNumber
                      rules={{
                        required: "This field can't be empty",
                        min: {
                          value: 0,
                          message: 'The amount must be at least 0',
                        },
                        pattern: {
                          value: /^\d*\.?\d{0,2}$/,
                          message: 'Please enter a valid amount',
                        },
                      }}
                    >
                      <Input
                        placeholder="Enter"
                        label="Amount"
                        prefix={
                          <span className={styles.costPrefix}>
                            {getCurrencySign(currency)}
                          </span>
                        }
                        errorMessage={errors.average_cost?.message}
                      />
                    </FormInput>
                  </div>
                )}

                <div className={styles.formRow}>
                  <FormInput name="cost_visibility" control={control}>
                    <Select
                      options={visibilityOptions}
                      label={
                        <div className={styles.visibilityLabel}>
                          Visibility
                          <Tooltip
                            overlay="Select who can view the Meetings costs"
                            placement="top"
                            rootClassName={styles.visibilityTooltip}
                          >
                            <RiInformationLine
                              className={styles.visibilityLabelIcon}
                            />
                          </Tooltip>
                        </div>
                      }
                    />
                  </FormInput>
                </div>

                {isDirty && (
                  <div className={styles.buttonGroup}>
                    <Button variant="secondary" onClick={handleCancel}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSubmit(onSubmit)}>
                      Save changes
                    </Button>
                  </div>
                )}
              </>
            )}
          </form>
        </div>
        {confirmNavigateDialog}
        {confirmDeactivateDialog}
      </PageContainer>
    </>
  );
};

export default MeetingCostsPage;
