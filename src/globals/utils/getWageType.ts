export const getWageType = (wageType: string | undefined) => {
  switch (wageType) {
    case 'per_member':
      return 'Cost per Member';
    case 'average':
      return 'Average cost';
    default:
      return wageType;
  }
};
