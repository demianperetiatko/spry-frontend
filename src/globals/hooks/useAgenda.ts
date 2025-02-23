import { useQuery, useMutation } from '@tanstack/react-query';
import { agendaService, AgendaTemplate } from '../services/agendaService';

export const AGENDA_TEMPLATES_QUERY_KEY = ['agendaTemplates'];

export default function useAgenda() {
  const templates = useQuery({
    queryKey: AGENDA_TEMPLATES_QUERY_KEY,
    queryFn: () => agendaService.getTemplates(),
  });

  const createTemplate = useMutation({
    mutationFn: (template: Omit<AgendaTemplate, 'id'>) =>
      agendaService.createTemplate(template),
    onSuccess: () => {
      templates.refetch();
    },
  });

  const updateTemplate = useMutation({
    mutationFn: ({
      id,
      template,
    }: {
      id: number;
      template: Omit<AgendaTemplate, 'id'>;
    }) => agendaService.updateTemplate(id, template),
    onSuccess: () => {
      templates.refetch();
    },
  });

  const deleteTemplate = useMutation({
    mutationFn: (id: number) => agendaService.deleteTemplate(id),
    onSuccess: () => {
      templates.refetch();
    },
  });

  return {
    templates,
    createTemplate,
    updateTemplate,
    deleteTemplate,
  };
}
