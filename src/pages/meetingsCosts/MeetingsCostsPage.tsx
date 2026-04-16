import React, { useCallback, useEffect } from 'react';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { RiInformationLine } from '@remixicon/react';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import {
  Select,
  Input,
  Button,
  Toggle,
  RadioButtonGroup,
  FieldWrapper,
} from 'components/forms';
import { Tooltip } from 'components';
import { useMeetingsCostsDialogs } from './useMeetingsCostsDialogs';
import { useContent } from 'globals/hooks/useContent';
import { CostSettings } from 'globals/services/organizationService';
import { useOrganization, useNavigationPrompt } from 'globals/hooks';
import { currencyOptions } from 'globals/constants/currency';
import { useMembers } from 'globals/hooks/useMembers';
import { PROFILE_TYPES } from 'globals/constants/profile';

import styles from './MeetingsCostsPage.module.scss';
import { getCurrencySign } from 'globals/utils/getCurrencySign';
import { logEvent, logEventObject } from 'globals/utils/amplitude';
import {
  AMPLITUDE_EVENT_NAMES,
  AMPLITUDE_EVENTS,
} from 'globals/constants/amplitudeEvents';
import { getWageType } from 'globals/utils/getWageType';
import { getCostPeriod } from 'globals/utils/getCostPeriod';
import { getCurrencyName } from 'globals/utils/getCurrencyName';

const defaultValues: CostSettings = {
  cost_is_active: false,
  currency_code: 'USD',
  cost_period: 'hour',
  cost_type: 'per_member',
  cost_avg: null,
  cost_visibility: PROFILE_TYPES.admin,
};

const getPeriodOptions = (getContent: any) => [
  { label: getContent('settings.meetingsCosts.options.year'), value: 'year' },
  { label: getContent('settings.meetingsCosts.options.month'), value: 'month' },
  { label: getContent('settings.meetingsCosts.options.hour'), value: 'hour' },
];

const getVisibilityOptions = (getContent: any) => [
  { label: getContent('settings.meetingsCosts.options.admin'), value: 'admin' },
  {
    label: getContent('settings.meetingsCosts.options.manager'),
    value: 'manager',
  },
  { label: getContent('settings.meetingsCosts.options.all'), value: 'all' },
];

const HOURS_PER_MONTH = 168;
const MONTHS_PER_YEAR = 12;

const periodConversionRates: Record<string, Record<string, number>> = {
  hour: {
    month: HOURS_PER_MONTH,
    year: HOURS_PER_MONTH * MONTHS_PER_YEAR,
  },
  month: {
    hour: 1 / HOURS_PER_MONTH,
    year: MONTHS_PER_YEAR,
  },
  year: {
    hour: 1 / (HOURS_PER_MONTH * MONTHS_PER_YEAR),
    month: 1 / MONTHS_PER_YEAR,
  },
};

const MeetingsCostsPage = () => {
  const { getContent } = useContent();
  const {
    handleSubmit,
    formState: { isDirty, errors },
    control,
    watch,
    reset,
    setValue,
    register,
    getValues,
    setError,
  } = useForm<CostSettings>({ defaultValues });

  const { costSettings, updateCostSettings } = useOrganization();

  const { mutateAsync: mutateSettings } = updateCostSettings;
  const { data: costSettingsData } = costSettings;

  const { membersList } = useMembers();
  const { data: members } = membersList;

  useEffect(() => {
    if (costSettingsData?.cost_is_active) {
      reset({ ...costSettingsData });
    }
  }, [costSettingsData, reset]);

  const costTypeOptions = [
    {
      value: 'per_member',
      children: (
        <div className={styles.costType}>
          <div className={styles.costTypeTitle}>
            {getContent('settings.meetingsCosts.typePerMemberTitle')}
          </div>
          <div className={styles.costTypeDescription}>
            {getContent('settings.meetingsCosts.typePerMemberDesc')}{' '}
            <Link to="/settings/members" className={styles.costTypeLink}>
              {getContent('settings.members.title')}
            </Link>{' '}
          </div>
        </div>
      ),
    },
    {
      value: 'average',
      children: (
        <div className={styles.costType}>
          <div className={styles.costTypeTitle}>
            {getContent('settings.meetingsCosts.typeAverageTitle')}
          </div>
          <div className={styles.costTypeDescription}>
            {getContent('settings.meetingsCosts.typeAverageDesc')}
          </div>
        </div>
      ),
    },
  ];

  const costType = watch('cost_type');
  const isActive = watch('cost_is_active');
  const currency = watch('currency_code');

  const { submitDialog, deactivateDialog } = useMeetingsCostsDialogs();
  const { modal: confirmSubmitDialog, invoke: confirmSubmit } = submitDialog;
  const { modal: confirmDeactivateDialog, invoke: confirmDeactivate } =
    deactivateDialog;

  const handleValidationError = useCallback(
    (error: { status: number; errors?: Record<string, string> }) => {
      if (error.status === 422 && error.errors) {
        Object.entries(error.errors).forEach(([fieldName, errorMessage]) => {
          setError(fieldName as keyof CostSettings, {
            type: 'server',
            message: errorMessage as string,
          });
        });
      } else {
        toast.error(getContent('settings.meetingsCosts.validation.saveFailed'));
      }
    },
    [setError, getContent],
  );

  const handleCancel = useCallback(() => {
    reset();
  }, [reset]);

  const handleSaveSettings = useCallback(
    async (data: CostSettings, skipConfirmation = false) => {
      const hasCostAverage =
        costSettingsData?.cost_type === 'average' &&
        costSettingsData?.cost_avg !== null;
      const hasCostPerMember =
        costSettingsData?.cost_type === 'per_member' &&
        members?.some((member) => member.cost !== null);

      if (!skipConfirmation && (hasCostAverage || hasCostPerMember)) {
        const confirmed = await confirmSubmit();
        if (!confirmed) {
          handleCancel();
          return;
        }
      }

      try {
        await mutateSettings(data);

        logEvent(AMPLITUDE_EVENT_NAMES.SETTINGS_MEETINGS_COSTS_EDITED, {
          Action: costSettingsData?.cost_is_active ? 'Edited' : 'Activated',
          Currency: getCurrencyName(data?.currency_code),
          'Cost Period': getCostPeriod(data?.cost_period),
          'Wage Type': getWageType(data?.cost_type),
        });

        toast.success(getContent('settings.meetingsCosts.toast.updated'));
      } catch (error) {
        handleValidationError(error);
        throw error;
      }
    },
    [
      costSettingsData?.cost_type,
      costSettingsData?.cost_avg,
      costSettingsData?.cost_is_active,
      members,
      confirmSubmit,
      handleCancel,
      mutateSettings,
      handleValidationError,
    ],
  );

  const onSubmit: SubmitHandler<CostSettings> = useCallback(
    (data) => handleSaveSettings(data, false),
    [handleSaveSettings],
  );

  const handleNavigationConfirm = useCallback(() => {
    return new Promise<void>((resolve, reject) => {
      handleSubmit(
        (data) => handleSaveSettings(data, true).then(resolve).catch(reject),
        () => reject(new Error('Form validation failed')),
      )();
    });
  }, [handleSubmit, handleSaveSettings]);

  const { confirmNavigateDialog } = useNavigationPrompt({
    shouldBlock: isDirty,
    onConfirm: handleNavigationConfirm,
    onDismiss: handleCancel,
    content: getContent('settings.meetingsCosts.dialogs.saveContent'),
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
            await mutateSettings({ cost_is_active: newValue });

            logEventObject(
              AMPLITUDE_EVENTS.SETTINGS_MEETINGS_COSTS_EDITED_DEACTIVATED,
            );

            toast.success(
              getContent('settings.meetingsCosts.toast.deactivated'),
            );
            reset({ ...costSettingsData, cost_is_active: newValue });
          } catch (error) {
            handleValidationError(error);
          }
        }
      } else {
        setValue('cost_is_active', newValue, { shouldDirty: true });
      }
    },
    [
      confirmDeactivate,
      mutateSettings,
      reset,
      setValue,
      costSettingsData,
      handleValidationError,
    ],
  );

  const convertCost = (
    amount: number,
    fromPeriod: string,
    toPeriod: string,
  ): number => {
    if (fromPeriod === toPeriod) return amount;
    const rate = periodConversionRates[fromPeriod][toPeriod];
    return Math.round(amount * rate);
  };

  const handlePeriodChange = useCallback(
    (option: { label: string; value: string }) => {
      const newPeriod = option.value;

      if (costType === 'average') {
        const { cost_period: oldPeriod, cost_avg: averageCost } = getValues();

        if (averageCost && oldPeriod) {
          const newCost = convertCost(averageCost, oldPeriod, newPeriod);
          setValue('cost_avg', newCost, { shouldDirty: true });
        }
      }

      setValue('cost_period', newPeriod, { shouldDirty: true });
    },
    [costType, getValues, setValue],
  );

  return (
    <>
      <PageHeader title={getContent('settings.meetingsCosts.headerTitle')} />
      <PageContainer>
        <div className={styles.container}>
          <div className={styles.description}>
            {getContent('settings.meetingsCosts.headerDescription')}
          </div>
          <div className={styles.formContainer}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name="cost_is_active"
                control={control}
                render={({ field }) => (
                  <Toggle
                    label={getContent('settings.meetingsCosts.enableCosts')}
                    className={styles.enableMeetingCosts}
                    direction="left"
                    checked={field.value}
                    onChange={handleCostIsActiveChange}
                  />
                )}
              />

              {isActive && (
                <>
                  <div className={styles.formRowNarrow}>
                    <Controller
                      name="currency_code"
                      control={control}
                      render={({ field, fieldState: { error } }) => (
                        <FieldWrapper
                          label={getContent(
                            'settings.meetingsCosts.currencyLabel',
                          )}
                          errorMessage={error?.message}
                          className={styles.inputFieldWrapper}
                        >
                          <Select
                            options={currencyOptions}
                            value={currencyOptions.find(
                              (option) => option.value === field.value,
                            )}
                            onChange={(option: {
                              label: string;
                              value: string;
                            }) => field.onChange(option?.value)}
                          />
                        </FieldWrapper>
                      )}
                    />
                  </div>

                  <div className={styles.formRowNarrow}>
                    <Controller
                      name="cost_period"
                      control={control}
                      render={({ field, fieldState: { error } }) => (
                        <FieldWrapper
                          label={getContent(
                            'settings.meetingsCosts.periodLabel',
                          )}
                          errorMessage={error?.message}
                          className={styles.inputFieldWrapper}
                        >
                          <Select
                            options={getPeriodOptions(getContent)}
                            value={getPeriodOptions(getContent).find(
                              (option) => option.value === field.value,
                            )}
                            onChange={handlePeriodChange}
                          />
                        </FieldWrapper>
                      )}
                    />
                  </div>

                  <div className={styles.formRow}>
                    <Controller
                      name="cost_type"
                      control={control}
                      render={({ field }) => (
                        <RadioButtonGroup
                          options={costTypeOptions}
                          className={styles.costTypeRadioButton}
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>

                  {costType === 'average' && (
                    <div className={styles.averageCost}>
                      <FieldWrapper
                        label={getContent(
                          'settings.meetingsCosts.averageCostLabel',
                        )}
                        errorMessage={errors.cost_avg?.message}
                      >
                        <Input
                          {...register('cost_avg', {
                            required: getContent(
                              'settings.meetingsCosts.validation.amountEmpty',
                            ),
                            setValueAs: (value) => {
                              return value
                                ? parseFloat(String(value).replace(',', '.'))
                                : value;
                            },
                            validate: (value: number) => {
                              if (value < 0)
                                return getContent(
                                  'settings.meetingsCosts.validation.amountInvalid',
                                );
                              if (!/^\d*\.?\d{0,2}$/.test(String(value)))
                                return getContent(
                                  'settings.meetingsCosts.validation.amountInvalid',
                                );
                              return true;
                            },
                          })}
                          type="number"
                          min={0}
                          value={watch('cost_avg')?.toString()}
                          placeholder={getContent(
                            'common.form.placeholders.enter',
                          )}
                          prefix={
                            <span className={styles.costPrefix}>
                              {getCurrencySign(currency)}
                            </span>
                          }
                        />
                      </FieldWrapper>
                    </div>
                  )}

                  <div className={styles.formRow}>
                    <Controller
                      name="cost_visibility"
                      control={control}
                      render={({ field, fieldState: { error } }) => (
                        <FieldWrapper
                          errorMessage={error?.message}
                          label={
                            <div className={styles.visibilityLabel}>
                              {getContent(
                                'settings.meetingsCosts.visibilityLabel',
                              )}
                              <Tooltip
                                overlay={getContent(
                                  'settings.meetingsCosts.visibilityTooltip',
                                )}
                                placement="top"
                                rootClassName={styles.visibilityTooltip}
                              >
                                <div style={{ display: 'flex' }}>
                                  <RiInformationLine
                                    className={styles.visibilityLabelIcon}
                                  />
                                </div>
                              </Tooltip>
                            </div>
                          }
                          className={styles.inputFieldWrapper}
                        >
                          <Select
                            options={getVisibilityOptions(getContent)}
                            value={getVisibilityOptions(getContent).find(
                              (option) => option.value === field.value,
                            )}
                            onChange={(option: {
                              label: string;
                              value: string;
                            }) => field.onChange(option?.value)}
                          />
                        </FieldWrapper>
                      )}
                    />
                  </div>

                  {isDirty && (
                    <div className={styles.buttonGroup}>
                      <Button variant="secondary" onClick={handleCancel}>
                        {getContent('common.global.buttons.cancel')}
                      </Button>
                      <Button
                        variant="primary"
                        onClick={handleSubmit(onSubmit)}
                      >
                        {getContent('common.global.buttons.save')}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </form>
          </div>
          {confirmNavigateDialog}
          {confirmSubmitDialog}
          {confirmDeactivateDialog}
        </div>
      </PageContainer>
    </>
  );
};

export default MeetingsCostsPage;
