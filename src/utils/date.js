import { format } from 'date-fns';

export const formatDate = (date) => {
    return date ? format(date, 'yyyy-MM-dd') : '';
};
